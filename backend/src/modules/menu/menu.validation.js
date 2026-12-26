/* =========================================================
   MENU & CATEGORY VALIDATION MIDDLEWARES
========================================================= */

export const validateCategory = (req, res, next) => {
  const { name } = req.body;

  if (!name || !String(name).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Category name is required",
    });
  }

  next();
};

export const validateMenuItem = (req, res, next) => {
  const { name, price, category, type, rating } = req.body;
  const isUpdate = req.method === "PUT" || req.method === "PATCH";

  if (!isUpdate || name !== undefined) {
    const trimmedName = String(name || "").trim();
    if (!trimmedName) {
      return res.status(400).json({
        status: "fail",
        message: "Dish name is required",
      });
    }
    if (trimmedName.length > 120) {
      return res.status(400).json({
        status: "fail",
        message: "Dish name cannot exceed 120 characters",
      });
    }
  }

  if (!isUpdate || price !== undefined) {
    const parsedPrice = Number(price);
    if (
      price === undefined ||
      price === "" ||
      Number.isNaN(parsedPrice) ||
      parsedPrice <= 0
    ) {
      return res.status(400).json({
        status: "fail",
        message: "Dish price must be greater than ₹0",
      });
    }
  }

  if (!isUpdate || category !== undefined) {
    const cleanCat = String(category || "").trim().toLowerCase();
    if (!cleanCat || cleanCat === "all" || cleanCat === "__new__") {
      return res.status(400).json({
        status: "fail",
        message: "Please choose or enter a valid category name",
      });
    }
  }

  if (type !== undefined && !["veg", "non-veg"].includes(type)) {
    return res.status(400).json({
      status: "fail",
      message: "Dish type must be either 'veg' or 'non-veg'",
    });
  }

  if (rating !== undefined) {
    const parsedRating = Number(rating);
    if (Number.isNaN(parsedRating) || parsedRating < 0 || parsedRating > 5) {
      return res.status(400).json({
        status: "fail",
        message: "Rating must be between 0 and 5",
      });
    }
  }

  next();
};
