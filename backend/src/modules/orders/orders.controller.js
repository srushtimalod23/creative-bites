import mongoose from "mongoose";
import Order from "./orders.model.js";
import User from "../auth/auth.model.js";
import { MenuItem } from "../menu/menu.model.js";
import Offer from "../offers/offers.model.js";
import { validateOfferForUser } from "../offers/offers.controller.js";
import { getOrCreateRestaurant } from "../restaurant/restaurant.controller.js";
import { AdminNotification, recordAdminAudit } from "../admin/admin.model.js";
import { emitAdminEvent } from "../admin/admin.events.js";
import { buildFoodieQuests } from "../profile/profile.loyalty.js";
import { saveImageInput } from "../../utils/imageStorage.js";

const syncUserSnapshotAfterOrder = async (userId, { clearCart = false } = {}) => {
  if (!userId) return;
  try {
    const [user, orders] = await Promise.all([
      User.findById(userId),
      Order.find({ user: userId }).populate("items.menuItem", "category type"),
    ]);
    if (!user) return;
    if (clearCart) user.cart = [];
    user.loyalty = buildFoodieQuests(user, orders).summary;
    await user.save();
  } catch {
    // Non-blocking user snapshot sync
  }
};

const notifyAdmins = async ({ type, title, message, order }) => {
  try {
    const notification = await AdminNotification.create({
      type,
      title,
      message,
      orderId: order?._id || null,
      orderNumber: order?.orderNumber || "",
    });
    emitAdminEvent(type, { notification, order });
  } catch {
    // Non-blocking notification
  }
};

const logOrderAudit = async (req, action, details = {}) => {
  await recordAdminAudit(req, action, "orders", details);
};

const generateOrderNumber = (prefix = "CRV") => {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${randomDigits}`;
};

const formatPaymentStatus = (paymentMethod = "cod") => {
  const method = String(paymentMethod).toLowerCase();
  if (method === "upi") return "Paid (UPI)";
  if (method === "card") return "Paid (Card)";
  if (method === "cod") return "Cash on Delivery";
  return paymentMethod;
};

// Resolve items against MenuItem collection when IDs are provided
const resolveOrderItems = async (rawItems, req = null) => {
  const resolved = [];
  for (const raw of rawItems) {
    let menuDoc = null;
    if (raw.menuItem && mongoose.Types.ObjectId.isValid(raw.menuItem)) {
      menuDoc = await MenuItem.findById(raw.menuItem);
      if (!menuDoc) {
        const err = new Error(`Menu item not found: ${raw.menuItem}`);
        err.statusCode = 404;
        throw err;
      }
      if (!menuDoc.inStock) {
        const err = new Error(`"${menuDoc.name}" is currently sold out`);
        err.statusCode = 400;
        throw err;
      }
    }

    const quantity = Number(raw.quantity);
    const price = menuDoc ? menuDoc.price : Number(raw.price);
    if (Number.isNaN(price) || price < 0) {
      const err = new Error(`Invalid price for item "${raw.name}"`);
      err.statusCode = 400;
      throw err;
    }

    let resolvedImage = menuDoc ? menuDoc.image : raw.image || "";
    if (
      resolvedImage &&
      String(resolvedImage).trim().toLowerCase().startsWith("data:")
    ) {
      resolvedImage = await saveImageInput(resolvedImage, {
        req,
        folder: "menu",
        prefix: menuDoc?.name || raw.name || "dish",
      });
    }

    resolved.push({
      menuItem: menuDoc ? menuDoc._id : undefined,
      name: menuDoc ? menuDoc.name : String(raw.name).trim(),
      quantity,
      price,
      image: resolvedImage,
      isReady: Boolean(raw.isReady),
    });
  }
  return resolved;
};

/* =========================================================
   @desc    Place a new customer order
   @route   POST /api/orders
   @access  Private
========================================================= */
export const placeOrder = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    const { settings } = restaurant;

    if (!settings.acceptingOrders) {
      return res.status(503).json({
        status: "fail",
        message: "Restaurant is currently not accepting new orders. Please try again shortly.",
      });
    }

    const {
      items: rawItems,
      orderType = "Delivery",
      tableNumber = "",
      addressDetails,
      deliveryAddress,
      paymentMethod = "cod",
      instructions = "",
      couponCode = "",
    } = req.body;

    const resolvedItems = await resolveOrderItems(rawItems, req);
    const subtotal = resolvedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (subtotal < (settings.minOrderAmount || 0)) {
      return res.status(400).json({
        status: "fail",
        message: `Minimum order amount is ₹${settings.minOrderAmount}`,
      });
    }

    const baseDeliveryFee = orderType === "Delivery" ? 40 : 0;
    const packagingCharge = settings.packagingCharge || 0;
    const taxAmount = Math.round((subtotal * (settings.gstPercentage || 0)) / 100);

    let discountAmount = 0;
    let appliedCode = "";

    if (couponCode && couponCode.trim()) {
      const cleanCode = couponCode.trim().toUpperCase();
      const offer = await Offer.findOne({ code: cleanCode });
      const discountResult = await validateOfferForUser(
        offer,
        req.user._id,
        subtotal,
        baseDeliveryFee
      );

      if (!discountResult.valid) {
        return res.status(400).json({
          status: "fail",
          message: discountResult.message,
        });
      }

      discountAmount = discountResult.discountAmount;
      appliedCode = cleanCode;
      offer.usedCount += 1;
      if (offer.usageLimit > 0 && offer.usedCount >= offer.usageLimit) {
        offer.status = "paused";
      }
      await offer.save();
    }

    const totalAmount = Math.max(
      0,
      subtotal + baseDeliveryFee + packagingCharge + taxAmount - discountAmount
    );

    const formattedAddress =
      deliveryAddress ||
      (addressDetails
        ? `${addressDetails.type || "Home"} • ${addressDetails.address}, ${addressDetails.city}`
        : "");

    const order = await Order.create({
      orderNumber: generateOrderNumber("CRV"),
      user: req.user._id,
      customerName:
        addressDetails?.name?.trim() ||
        `${req.user.firstName} ${req.user.lastName}`.trim(),
      customerPhone: addressDetails?.phone?.trim() || req.user.phone,
      orderType,
      tableNumber,
      deliveryAddress: formattedAddress,
      addressDetails,
      items: resolvedItems,
      subtotal,
      deliveryFee: baseDeliveryFee,
      packagingCharge,
      taxAmount,
      discountAmount,
      couponCode: appliedCode,
      totalAmount,
      paymentMethod,
      paymentStatus: formatPaymentStatus(paymentMethod),
      status: settings.autoAcceptOrders ? "PREPARING" : "PENDING",
      instructions: instructions.trim(),
    });

    // Update menu item order counts
    for (const item of resolvedItems) {
      if (item.menuItem) {
        await MenuItem.findByIdAndUpdate(item.menuItem, {
          $inc: { ordersCount: item.quantity },
        });
      }
    }

    // Clear user's saved cart and update loyalty summary inside users collection
    await syncUserSnapshotAfterOrder(req.user._id, { clearCart: true });

    await notifyAdmins({
      type: "NEW_ORDER",
      title: `New order #${order.orderNumber} received!`,
      message: `${order.customerName} · ₹${order.totalAmount} · ${order.orderType}`,
      order,
    });

    return res.status(201).json({
      status: "success",
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get logged-in user's order history
   @route   GET /api/orders/my
   @access  Private
========================================================= */
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({
      status: "success",
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get single order by ID or orderNumber
   @route   GET /api/orders/:id
   @access  Private (owner or admin)
========================================================= */
export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { orderNumber: id.toUpperCase() };

    const order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({
        status: "fail",
        message: "Order not found",
      });
    }

    const isOwner = order.user && order.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to view this order",
      });
    }

    return res.status(200).json({
      status: "success",
      order,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get all orders with filters & metrics (Admin)
   @route   GET /api/orders
   @access  Admin
========================================================= */
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, orderType, search, sortBy = "NEWEST" } = req.query;
    const filter = {};

    if (status && status !== "ALL") {
      filter.status = status;
    }

    if (orderType && orderType !== "ALL") {
      filter.orderType = orderType;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [
        { orderNumber: regex },
        { customerName: regex },
        { customerPhone: regex },
        { tableNumber: regex },
        { "items.name": regex },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sortBy === "HIGHEST") sortOption = { totalAmount: -1 };
    if (sortBy === "LOWEST") sortOption = { totalAmount: 1 };

    const [orders, allOrdersForMetrics] = await Promise.all([
      Order.find(filter).sort(sortOption),
      Order.find({}, "status totalAmount"),
    ]);

    const metrics = {
      totalOrders: allOrdersForMetrics.length,
      totalRevenue: allOrdersForMetrics
        .filter((o) => o.status !== "CANCELLED")
        .reduce((sum, o) => sum + (o.totalAmount || 0), 0),
      pendingCount: allOrdersForMetrics.filter((o) => o.status === "PENDING").length,
      preparingCount: allOrdersForMetrics.filter((o) => o.status === "PREPARING").length,
      readyCount: allOrdersForMetrics.filter((o) => o.status === "READY").length,
      transitCount: allOrdersForMetrics.filter((o) => o.status === "OUT_FOR_DELIVERY").length,
      completedCount: allOrdersForMetrics.filter((o) => o.status === "COMPLETED").length,
      cancelledCount: allOrdersForMetrics.filter((o) => o.status === "CANCELLED").length,
    };

    return res.status(200).json({
      status: "success",
      count: orders.length,
      metrics,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Create manual/POS order from Admin Portal
   @route   POST /api/orders/manual
   @access  Admin
========================================================= */
export const createManualOrder = async (req, res, next) => {
  try {
    const {
      customerName,
      customerPhone,
      orderType = "Dine-in",
      tableNumber = "",
      deliveryAddress = "",
      items: rawItems,
      paymentMethod = "Paid (UPI)",
      instructions = "",
      status,
    } = req.body;

    const restaurant = await getOrCreateRestaurant();
    const { settings } = restaurant;

    const resolvedItems = await resolveOrderItems(rawItems, req);
    const subtotal = resolvedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const deliveryFee = orderType === "Delivery" ? 40 : 0;
    const packagingCharge = settings?.packagingCharge || 0;
    const taxAmount = Math.round((subtotal * (settings?.gstPercentage || 0)) / 100);
    const totalAmount = Math.max(0, subtotal + deliveryFee + packagingCharge + taxAmount);

    // Link registered customer if phone matches an account in users collection
    const lastTenPhone = String(customerPhone).replace(/\D/g, "").slice(-10);
    const matchedCustomer =
      lastTenPhone.length === 10
        ? await User.findOne({ phone: lastTenPhone }).select("_id")
        : null;

    const order = await Order.create({
      orderNumber: generateOrderNumber("ORD"),
      user: matchedCustomer?._id || null,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      orderType,
      tableNumber: orderType === "Dine-in" ? tableNumber.trim() : "",
      deliveryAddress: orderType === "Delivery" ? deliveryAddress.trim() : "",
      items: resolvedItems,
      subtotal,
      deliveryFee,
      packagingCharge,
      taxAmount,
      totalAmount,
      paymentMethod,
      paymentStatus: formatPaymentStatus(paymentMethod),
      status: status || (settings?.autoAcceptOrders ? "PREPARING" : "PENDING"),
      instructions: instructions.trim(),
    });

    // Update menu item order counts
    for (const item of resolvedItems) {
      if (item.menuItem) {
        await MenuItem.findByIdAndUpdate(item.menuItem, {
          $inc: { ordersCount: item.quantity },
        });
      }
    }

    await logOrderAudit(req, "MANUAL_ORDER_CREATED", {
      orderNumber: order.orderNumber,
      orderType: order.orderType,
      totalAmount: order.totalAmount,
    });

    if (matchedCustomer?._id) {
      await syncUserSnapshotAfterOrder(matchedCustomer._id);
    }

    await notifyAdmins({
      type: "NEW_ORDER",
      title: `Manual order #${order.orderNumber} created`,
      message: `${order.customerName} · ₹${order.totalAmount} · ${order.orderType}${order.tableNumber ? ` (${order.tableNumber})` : ""}`,
      order,
    });

    return res.status(201).json({
      status: "success",
      message: `Manual order #${order.orderNumber} created`,
      order,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update order status (Admin)
   @route   PATCH /api/orders/:id/status
   @access  Admin
========================================================= */
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { orderNumber: id.toUpperCase() };

    const order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }

    order.status = req.body.status;
    if (req.body.status === "READY" || req.body.status === "COMPLETED") {
      order.items.forEach((item) => {
        item.isReady = true;
      });
    }

    await order.save();
    await logOrderAudit(req, "ORDER_STATUS_UPDATED", {
      orderNumber: order.orderNumber,
      status: order.status,
    });

    return res.status(200).json({
      status: "success",
      message: `Order #${order.orderNumber} moved to ${order.status.replace(/_/g, " ")}`,
      order,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Toggle kitchen readiness for a single order item
   @route   PATCH /api/orders/:id/items/:itemIndex/ready
   @access  Admin
========================================================= */
export const toggleOrderItemReady = async (req, res, next) => {
  try {
    const { id, itemIndex } = req.params;
    const idx = Number(itemIndex);
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { orderNumber: id.toUpperCase() };

    const order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }

    if (Number.isNaN(idx) || idx < 0 || idx >= order.items.length) {
      return res.status(400).json({ status: "fail", message: "Invalid item index" });
    }

    order.items[idx].isReady = !order.items[idx].isReady;
    await order.save();
    await logOrderAudit(req, "ORDER_ITEM_READY_TOGGLED", {
      orderNumber: order.orderNumber,
      itemName: order.items[idx].name,
      isReady: order.items[idx].isReady,
    });

    return res.status(200).json({
      status: "success",
      message: `Updated item readiness for "${order.items[idx].name}"`,
      order,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Cancel an order
   @route   PATCH /api/orders/:id/cancel
   @access  Private (owner while pending/preparing, or admin)
========================================================= */
export const cancelOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { orderNumber: id.toUpperCase() };

    const order = await Order.findOne(query);
    if (!order) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }

    const isOwner = order.user && order.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to cancel this order",
      });
    }

    if (!isAdmin && !["PENDING", "PREPARING"].includes(order.status)) {
      return res.status(400).json({
        status: "fail",
        message: "Order cannot be cancelled once it is ready or out for delivery",
      });
    }

    order.status = "CANCELLED";
    order.cancelReason =
      req.body?.reason?.trim() ||
      (isAdmin ? "Cancelled by manager" : "Cancelled by customer");
    if (order.paymentStatus.startsWith("Paid")) {
      order.paymentStatus = "Refunded";
    }

    await order.save();
    if (order.couponCode) {
      const usedOffer = await Offer.findOne({ code: order.couponCode });
      if (usedOffer && usedOffer.usedCount > 0) {
        usedOffer.usedCount = Math.max(0, usedOffer.usedCount - 1);
        await usedOffer.save();
      }
    }
    await syncUserSnapshotAfterOrder(order.user);
    if (isAdmin) {
      await logOrderAudit(req, "ORDER_CANCELLED", {
        orderNumber: order.orderNumber,
        reason: order.cancelReason,
      });
    } else {
      // Clear user's saved cart and update loyalty summary inside users collection
    await syncUserSnapshotAfterOrder(req.user._id, { clearCart: true });

    await notifyAdmins({
        type: "ORDER_CANCELLED",
        title: `Order #${order.orderNumber} cancelled by customer`,
        message: `${order.customerName} · ${order.cancelReason}`,
        order,
      });
    }

    return res.status(200).json({
      status: "success",
      message: `Order #${order.orderNumber} has been cancelled`,
      order,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Admin dashboard overview KPIs & top dishes
   @route   GET /api/orders/stats/overview
   @access  Admin
========================================================= */
export const getOrderStats = async (req, res, next) => {
  try {
    const [orders, topDishes] = await Promise.all([
      Order.find().sort({ createdAt: -1 }),
      MenuItem.find().sort({ ordersCount: -1, rating: -1 }).limit(5),
    ]);

    const activeOrders = orders.filter((o) => o.status !== "CANCELLED");
    const totalRevenue = activeOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    return res.status(200).json({
      status: "success",
      stats: {
        totalOrders: orders.length,
        totalRevenue,
        avgOrderValue: activeOrders.length
          ? Math.round(totalRevenue / activeOrders.length)
          : 0,
        byStatus: {
          PENDING: orders.filter((o) => o.status === "PENDING").length,
          PREPARING: orders.filter((o) => o.status === "PREPARING").length,
          READY: orders.filter((o) => o.status === "READY").length,
          OUT_FOR_DELIVERY: orders.filter((o) => o.status === "OUT_FOR_DELIVERY").length,
          COMPLETED: orders.filter((o) => o.status === "COMPLETED").length,
          CANCELLED: orders.filter((o) => o.status === "CANCELLED").length,
        },
        byType: {
          Delivery: orders.filter((o) => o.orderType === "Delivery").length,
          "Dine-in": orders.filter((o) => o.orderType === "Dine-in").length,
          Takeaway: orders.filter((o) => o.orderType === "Takeaway").length,
        },
      },
      topDishes,
      recentOrders: orders.slice(0, 10),
    });
  } catch (error) {
    next(error);
  }
};
