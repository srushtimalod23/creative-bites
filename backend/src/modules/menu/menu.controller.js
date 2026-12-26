import mongoose from "mongoose";
import { Category, MenuItem } from "./menu.model.js";
import Order from "../orders/orders.model.js";
import { recordAdminAudit } from "../admin/admin.model.js";
import {
  saveImageInput,
  deleteStoredImageIfUnused,
} from "../../utils/imageStorage.js";

const toSlug = (text) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const escapeRegex = (text) =>
  String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const formatCategoryTitle = (slug, explicitName) => {
  if (explicitName && String(explicitName).trim()) {
    return String(explicitName).trim();
  }
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

const ensureCategoryExists = async (rawCategory, categoryName, categoryIcon) => {
  const slug = toSlug(rawCategory);
  if (!slug || slug === "all") return null;

  const existing = await Category.findOne({ slug });
  if (existing) return existing;

  const count = await Category.countDocuments();
  return await Category.create({
    slug,
    name: formatCategoryTitle(slug, categoryName || rawCategory),
    icon: categoryIcon || "🍽️",
    sortOrder: count + 1,
  });
};

const logMenuAudit = async (req, action, resource, details = {}) => {
  await recordAdminAudit(req, action, resource, details);
};

const isMenuImageStillReferenced = async (imageUrl) => {
  const [inMenu, inOrders] = await Promise.all([
    MenuItem.exists({ image: imageUrl }),
    Order.exists({ "items.image": imageUrl }),
  ]);
  return Boolean(inMenu || inOrders);
};

/* =========================================================
   CATEGORIES CONTROLLERS
========================================================= */

export const getCategories = async (req, res, next) => {
  try {
    let categories = await Category.find().sort({ sortOrder: 1, createdAt: 1 });

    // Ensure master "all" category always exists in MongoDB
    if (!categories.some((c) => c.slug === "all")) {
      await Category.findOneAndUpdate(
        { slug: "all" },
        { $setOnInsert: { slug: "all", name: "All", icon: "🍽️", sortOrder: 0 } },
        { upsert: true }
      );
      categories = await Category.find().sort({ sortOrder: 1, createdAt: 1 });
    }

    return res.status(200).json({
      status: "success",
      count: categories.length,
      categories,
    });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, icon, sortOrder } = req.body;
    const trimmedName = name.trim();
    const slug = req.body.slug ? toSlug(req.body.slug) : toSlug(trimmedName);

    if (!slug) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid category name",
      });
    }

    const existing = await Category.findOne({ slug });
    if (existing) {
      return res.status(409).json({
        status: "fail",
        message: "A category with this name already exists",
      });
    }

    const category = await Category.create({
      slug,
      name: trimmedName,
      icon: icon || "🍽️",
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : 99,
    });

    await logMenuAudit(req, "CATEGORY_CREATED", "categories", {
      slug: category.slug,
      name: category.name,
    });

    return res.status(201).json({
      status: "success",
      message: `Created category "${category.name}"`,
      category,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { slug: id };

    const category = await Category.findOne(query);
    if (!category) {
      return res.status(404).json({
        status: "fail",
        message: "Category not found",
      });
    }

    if (req.body.name !== undefined) category.name = req.body.name.trim();
    if (req.body.icon !== undefined) category.icon = req.body.icon;
    if (req.body.sortOrder !== undefined) category.sortOrder = Number(req.body.sortOrder);

    await category.save();

    await logMenuAudit(req, "CATEGORY_UPDATED", "categories", {
      slug: category.slug,
      name: category.name,
    });

    return res.status(200).json({
      status: "success",
      message: `Updated category "${category.name}"`,
      category,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { slug: id };

    const category = await Category.findOne(query);
    if (!category) {
      return res.status(404).json({
        status: "fail",
        message: "Category not found",
      });
    }

    if (category.slug === "all") {
      return res.status(400).json({
        status: "fail",
        message: 'The "All" master category cannot be deleted',
      });
    }

    const assignedDishCount = await MenuItem.countDocuments({ category: category.slug });
    if (assignedDishCount > 0) {
      return res.status(400).json({
        status: "fail",
        message: `Cannot delete "${category.name}" while ${assignedDishCount} dish(es) use it. Reassign or delete those dishes first.`,
      });
    }

    await category.deleteOne();

    await logMenuAudit(req, "CATEGORY_DELETED", "categories", {
      slug: category.slug,
      name: category.name,
    });

    return res.status(200).json({
      status: "success",
      message: `Category "${category.name}" removed`,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   MENU ITEMS CONTROLLERS
========================================================= */

export const getMenuItems = async (req, res, next) => {
  try {
    const { category, type, search, popular, inStock } = req.query;
    const filter = {};

    if (category && category !== "all") {
      filter.category = category.toLowerCase().trim();
    }

    if (type && type !== "all") {
      filter.type = type;
    }

    if (popular === "true") {
      filter.popular = true;
    }

    if (inStock === "true") {
      filter.inStock = true;
    } else if (inStock === "false") {
      filter.inStock = false;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ name: regex }, { description: regex }, { category: regex }];
    }

    const items = await MenuItem.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      status: "success",
      count: items.length,
      items,
    });
  } catch (error) {
    next(error);
  }
};

export const getMenuItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid dish ID",
      });
    }

    const item = await MenuItem.findById(id);
    if (!item) {
      return res.status(404).json({
        status: "fail",
        message: "Dish not found",
      });
    }

    return res.status(200).json({
      status: "success",
      item,
    });
  } catch (error) {
    next(error);
  }
};

export const createMenuItem = async (req, res, next) => {
  try {
    const {
      name,
      description,
      price,
      category,
      categoryName,
      categoryIcon,
      type,
      rating,
      time,
      image,
      popular,
      inStock,
    } = req.body;

    const trimmedName = name.trim();
    const duplicate = await MenuItem.findOne({
      name: new RegExp(`^${escapeRegex(trimmedName)}$`, "i"),
    });
    if (duplicate) {
      return res.status(409).json({
        status: "fail",
        message: `A dish named "${trimmedName}" already exists in the menu`,
      });
    }

    const ensuredCategory = await ensureCategoryExists(
      category,
      categoryName,
      categoryIcon
    );
    if (!ensuredCategory) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide a valid category name",
      });
    }

    const savedImageUrl = await saveImageInput(image, {
      req,
      folder: "menu",
      prefix: toSlug(trimmedName) || "dish",
    });

    const item = await MenuItem.create({
      name: trimmedName,
      description: description?.trim() || "Freshly cooked to perfection",
      price: Number(price),
      category: ensuredCategory.slug,
      type: type || "veg",
      rating: rating !== undefined ? Number(rating) : 4.5,
      time: time?.trim() || "15-20 min",
      image:
        savedImageUrl && savedImageUrl.trim()
          ? savedImageUrl.trim()
          : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      popular: Boolean(popular),
      inStock: inStock !== undefined ? Boolean(inStock) : true,
    });

    await logMenuAudit(req, "MENU_ITEM_CREATED", "menuitems", {
      id: item._id,
      name: item.name,
      price: item.price,
      category: item.category,
    });

    return res.status(201).json({
      status: "success",
      message: `Added "${item.name}" to menu`,
      item,
      category: ensuredCategory,
    });
  } catch (error) {
    next(error);
  }
};

export const updateMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid dish ID",
      });
    }

    const item = await MenuItem.findById(id);
    if (!item) {
      return res.status(404).json({
        status: "fail",
        message: "Dish not found",
      });
    }

    if (req.body.name !== undefined) {
      const trimmedName = String(req.body.name).trim();
      const duplicate = await MenuItem.findOne({
        _id: { $ne: id },
        name: new RegExp(`^${escapeRegex(trimmedName)}$`, "i"),
      });
      if (duplicate) {
        return res.status(409).json({
          status: "fail",
          message: `Another dish named "${trimmedName}" already exists`,
        });
      }
      item.name = trimmedName;
    }

    let ensuredCategory = null;
    if (req.body.category !== undefined) {
      ensuredCategory = await ensureCategoryExists(
        req.body.category,
        req.body.categoryName,
        req.body.categoryIcon
      );
      if (!ensuredCategory) {
        return res.status(400).json({
          status: "fail",
          message: "Please provide a valid category name",
        });
      }
      item.category = ensuredCategory.slug;
    }

    const previousImage = item.image;
    const updatableFields = [
      "description",
      "price",
      "type",
      "rating",
      "time",
      "popular",
      "inStock",
    ];

    for (const field of updatableFields) {
      if (req.body[field] !== undefined) {
        if (field === "price" || field === "rating") {
          item[field] = Number(req.body[field]);
        } else if (field === "popular" || field === "inStock") {
          item[field] = Boolean(req.body[field]);
        } else {
          item[field] = String(req.body[field]).trim();
        }
      }
    }

    if (req.body.image !== undefined) {
      item.image = await saveImageInput(req.body.image, {
        req,
        folder: "menu",
        prefix: toSlug(item.name) || "dish",
      });
    }

    await item.save();

    if (previousImage && previousImage !== item.image) {
      await deleteStoredImageIfUnused(previousImage, isMenuImageStillReferenced);
    }

    await logMenuAudit(req, "MENU_ITEM_UPDATED", "menuitems", {
      id: item._id,
      name: item.name,
      price: item.price,
    });

    return res.status(200).json({
      status: "success",
      message: `Updated "${item.name}" successfully`,
      item,
      ...(ensuredCategory ? { category: ensuredCategory } : {}),
    });
  } catch (error) {
    next(error);
  }
};

export const toggleMenuItemStock = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid dish ID",
      });
    }

    const item = await MenuItem.findById(id);
    if (!item) {
      return res.status(404).json({
        status: "fail",
        message: "Dish not found",
      });
    }

    item.inStock =
      req.body?.inStock !== undefined ? Boolean(req.body.inStock) : !item.inStock;
    await item.save();

    await logMenuAudit(req, "MENU_ITEM_STOCK_TOGGLED", "menuitems", {
      id: item._id,
      name: item.name,
      inStock: item.inStock,
    });

    return res.status(200).json({
      status: "success",
      message: `Marked "${item.name}" as ${item.inStock ? "In Stock" : "Sold Out"}`,
      item,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid dish ID",
      });
    }

    const item = await MenuItem.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({
        status: "fail",
        message: "Dish not found",
      });
    }

    if (item.image) {
      await deleteStoredImageIfUnused(item.image, isMenuImageStillReferenced);
    }

    await logMenuAudit(req, "MENU_ITEM_DELETED", "menuitems", {
      id: item._id,
      name: item.name,
    });

    return res.status(200).json({
      status: "success",
      message: `Removed "${item.name}" from menu`,
    });
  } catch (error) {
    next(error);
  }
};
