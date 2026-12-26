import { ORDER_STATUSES, ORDER_TYPES } from "./orders.model.js";

/* =========================================================
   ORDERS VALIDATION MIDDLEWARES
========================================================= */

export const validateCreateOrder = (req, res, next) => {
  const { items, orderType, addressDetails, deliveryAddress } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      status: "fail",
      message: "Your cart is empty. Add at least one dish to place an order.",
    });
  }

  for (const item of items) {
    if (!item.name && !item.menuItem) {
      return res.status(400).json({
        status: "fail",
        message: "Each order item must specify a dish name or menuItem ID",
      });
    }
    if (!item.quantity || Number(item.quantity) < 1) {
      return res.status(400).json({
        status: "fail",
        message: "Each item quantity must be at least 1",
      });
    }
  }

  if (orderType && !ORDER_TYPES.includes(orderType)) {
    return res.status(400).json({
      status: "fail",
      message: `Invalid orderType. Allowed: ${ORDER_TYPES.join(", ")}`,
    });
  }

  const effectiveType = orderType || "Delivery";
  if (
    effectiveType === "Delivery" &&
    !deliveryAddress &&
    (!addressDetails || !addressDetails.address)
  ) {
    return res.status(400).json({
      status: "fail",
      message: "Delivery address is required for Delivery orders",
    });
  }

  next();
};

export const validateManualOrder = (req, res, next) => {
  const { customerName, customerPhone, items, orderType, tableNumber, deliveryAddress } = req.body;

  if (!customerName || !String(customerName).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Customer name is required",
    });
  }

  const cleanedPhone = String(customerPhone || "").replace(/\D/g, "");
  if (cleanedPhone.length < 10) {
    return res.status(400).json({
      status: "fail",
      message: "Please enter a valid 10-digit customer phone number",
    });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      status: "fail",
      message: "Order must contain at least one dish",
    });
  }

  for (const item of items) {
    if (!item.name && !item.menuItem) {
      return res.status(400).json({
        status: "fail",
        message: "Each order item must specify a dish name or menuItem ID",
      });
    }
    if (!item.quantity || Number(item.quantity) < 1) {
      return res.status(400).json({
        status: "fail",
        message: "Each item quantity must be at least 1",
      });
    }
  }

  if (orderType && !ORDER_TYPES.includes(orderType)) {
    return res.status(400).json({
      status: "fail",
      message: `Invalid orderType. Allowed: ${ORDER_TYPES.join(", ")}`,
    });
  }

  const effectiveType = orderType || "Dine-in";
  if (effectiveType === "Delivery" && !String(deliveryAddress || "").trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Delivery address is required for Delivery orders",
    });
  }

  if (effectiveType === "Dine-in" && !String(tableNumber || "").trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Table number is required for Dine-in orders",
    });
  }

  next();
};

export const validateOrderStatus = (req, res, next) => {
  const { status } = req.body;

  if (!status || !ORDER_STATUSES.includes(status)) {
    return res.status(400).json({
      status: "fail",
      message: `Invalid status. Allowed: ${ORDER_STATUSES.join(", ")}`,
    });
  }

  next();
};
