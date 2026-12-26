import { useState, useEffect, useCallback } from "react";
import {
  adminApiRequest,
  fetchMenuCategories,
  fetchMenuItems,
  normalizeCategory,
  normalizeMenuItem,
} from "@/lib/api";
import { categories as defaultCategories } from "@/data/foodData";
import {
  DEFAULT_PLACEHOLDER_IMAGE,
  DEFAULT_DISH_FORM,
} from "./menuConstants";
import { compressImageFile } from "@/utils/imageUtils";

// Helper to safely read, compress, and validate product image files
function processImageFile(file, onSuccess, onError) {
  compressImageFile(file, { maxDimension: 900, quality: 0.85 }, onSuccess, onError);
}

export function useMenuManagement() {
  const [menuItems, setMenuItems] = useState([]);
  const [categoryList, setCategoryList] = useState(defaultCategories);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all"); // 'all' | 'veg' | 'non-veg'

  // Three-dots action dropdown state for dishes
  const [activeActionMenuDishId, setActiveActionMenuDishId] = useState(null);

  // Close dropdown menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".dish-actions-menu")) {
        setActiveActionMenuDishId(null);
      }
    };
    if (activeActionMenuDishId !== null) {
      document.addEventListener("click", handleOutsideClick);
      return () => document.removeEventListener("click", handleOutsideClick);
    }
  }, [activeActionMenuDishId]);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState("");

  // Dish Add / Edit Modal State
  const [dishModalOpen, setDishModalOpen] = useState(false);
  const [editingDishId, setEditingDishId] = useState(null);
  const [dishForm, setDishForm] = useState(DEFAULT_DISH_FORM);
  const [dishFormError, setDishFormError] = useState("");
  const [savingDish, setSavingDish] = useState(false);

  // Category Modal State & Tabs
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryDialogTab, setCategoryDialogTab] = useState("manage"); // 'manage' | 'add'
  const [catSearchQuery, setCatSearchQuery] = useState("");
  const [editingCatId, setEditingCatId] = useState(null);
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("🍕");
  const [categoryFormError, setCategoryFormError] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);

  // Delete Confirmation Modal State (categories & dishes)
  const [deleteConfirm, setDeleteConfirm] = useState({
    open: false,
    type: null, // 'category' | 'dish'
    id: null,
    name: "",
  });

  // Show toast helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  // Load categories and dishes from MongoDB
  const loadMenuData = useCallback(async () => {
    setLoading(true);
    try {
      const [cats, items] = await Promise.all([
        fetchMenuCategories(),
        fetchMenuItems(),
      ]);
      setCategoryList(cats.length ? cats : defaultCategories);
      setMenuItems(items);
    } catch (err) {
      showToast(err.message || "Failed to load menu from database");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMenuData();
  }, [loadMenuData]);

  // Broadcast menu updates for other open components
  const notifyMenuUpdated = () => {
    window.dispatchEvent(new Event("cravebite_menu_updated"));
  };

  // Toggle inStock status in MongoDB
  const toggleStock = async (id) => {
    try {
      const res = await adminApiRequest(`/menu/items/${id}/stock`, {
        method: "PATCH",
      });
      if (res?.item) {
        const updatedItem = normalizeMenuItem(res.item);
        setMenuItems((prev) =>
          prev.map((item) => (item.id === id ? updatedItem : item))
        );
        notifyMenuUpdated();
        showToast(
          `Marked "${updatedItem.name}" as ${
            updatedItem.inStock ? "In Stock" : "Sold Out"
          }`
        );
      }
    } catch (err) {
      showToast(err.message || "Failed to update stock status");
    }
  };

  // Delete dish with confirmation modal
  const handleDeleteItem = (id) => {
    const target = menuItems.find((i) => i.id === id);
    if (!target) return;
    setDeleteConfirm({
      open: true,
      type: "dish",
      id: id,
      name: target.name,
    });
  };

  // Open modal for adding a new dish
  const handleOpenAddDish = () => {
    setEditingDishId(null);
    setDishFormError("");
    const nonAllCategories = categoryList.filter((c) => c.id !== "all");
    const defaultCategory =
      selectedCategory !== "all" && nonAllCategories.some((c) => c.id === selectedCategory)
        ? selectedCategory
        : nonAllCategories[0]?.id || "__new__";

    setDishForm({
      ...DEFAULT_DISH_FORM,
      category: defaultCategory,
      inStock: true,
    });
    setDishModalOpen(true);
  };

  // Open modal for editing an existing dish
  const handleOpenEditDish = (dish) => {
    setEditingDishId(dish.id);
    setDishFormError("");
    setDishForm({
      name: dish.name || "",
      description: dish.description || "",
      price: dish.price?.toString() || "",
      category: dish.category || "__new__",
      newCategoryName: "",
      newCategoryIcon: "🍽️",
      type: dish.type || "veg",
      time: dish.time || "15-20 min",
      image: dish.image || "",
      popular: Boolean(dish.popular),
      inStock: dish.inStock !== false,
    });
    setDishModalOpen(true);
  };

  // Handle local image file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    processImageFile(
      file,
      (dataUrl) => {
        setDishForm((prev) => ({ ...prev, image: dataUrl }));
        showToast("Dish photo uploaded successfully!");
      },
      showToast
    );
    e.target.value = "";
  };

  // Handle drag and drop image file upload
  const handleFileDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    processImageFile(
      file,
      (dataUrl) => {
        setDishForm((prev) => ({ ...prev, image: dataUrl }));
        showToast("Dish photo uploaded successfully!");
      },
      showToast
    );
  };

  // Submit dish form (Add or Edit in MongoDB)
  const handleDishSubmit = async (e) => {
    e.preventDefault();
    if (savingDish) return;
    setDishFormError("");

    const trimmedName = dishForm.name.trim();
    const parsedPrice = Number(dishForm.price);
    const isCreatingCategory = dishForm.category === "__new__";
    const resolvedCategory = isCreatingCategory
      ? dishForm.newCategoryName?.trim()
      : dishForm.category?.trim();

    if (!trimmedName) {
      setDishFormError("Please enter a dish name.");
      return;
    }

    if (!dishForm.price || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setDishFormError("Please enter a valid price greater than ₹0.");
      return;
    }

    if (!resolvedCategory || resolvedCategory.toLowerCase() === "all") {
      setDishFormError("Please choose an existing category or enter a new category name.");
      return;
    }

    const finalImage =
      (typeof dishForm.image === "string" && dishForm.image.trim()) ||
      DEFAULT_PLACEHOLDER_IMAGE;

    const payload = {
      name: trimmedName,
      description:
        dishForm.description.trim() || "Freshly cooked to perfection",
      price: parsedPrice,
      category: resolvedCategory,
      ...(isCreatingCategory
        ? {
            categoryName: resolvedCategory,
            categoryIcon: dishForm.newCategoryIcon || "🍽️",
          }
        : {}),
      type: dishForm.type === "non-veg" ? "non-veg" : "veg",
      time: dishForm.time?.trim() || "15-20 min",
      image: finalImage,
      popular: Boolean(dishForm.popular),
      inStock: dishForm.inStock !== false,
    };

    setSavingDish(true);
    try {
      if (editingDishId) {
        const res = await adminApiRequest(`/menu/items/${editingDishId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        if (res?.category) {
          const ensuredCat = normalizeCategory(res.category);
          setCategoryList((prev) =>
            prev.some((c) => c.id === ensuredCat.id) ? prev : [...prev, ensuredCat]
          );
        }
        if (res?.item) {
          const updatedItem = normalizeMenuItem(res.item);
          setMenuItems((prev) =>
            prev.map((item) =>
              item.id === editingDishId ? updatedItem : item
            )
          );
          showToast(`Updated "${updatedItem.name}" in database!`);
        }
      } else {
        const res = await adminApiRequest("/menu/items", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        if (res?.category) {
          const ensuredCat = normalizeCategory(res.category);
          setCategoryList((prev) =>
            prev.some((c) => c.id === ensuredCat.id) ? prev : [...prev, ensuredCat]
          );
        }
        if (res?.item) {
          const createdItem = normalizeMenuItem(res.item);
          setMenuItems((prev) => [createdItem, ...prev]);
          if (selectedCategory !== "all" && selectedCategory !== createdItem.category) {
            setSelectedCategory(createdItem.category);
          }
          showToast(`Saved "${createdItem.name}" to database!`);
        }
      }
      notifyMenuUpdated();
      setDishModalOpen(false);
    } catch (err) {
      setDishFormError(err.message || "Failed to save dish");
    } finally {
      setSavingDish(false);
    }
  };

  // Reset Category Form
  const resetCatForm = () => {
    setEditingCatId(null);
    setNewCatName("");
    setNewCatIcon("🍕");
    setCategoryFormError("");
  };

  // Open categories modal in manage tab
  const handleOpenManageCategories = () => {
    resetCatForm();
    setCategoryDialogTab("manage");
    setCategoryModalOpen(true);
  };

  // Open categories modal directly to add tab
  const handleOpenAddCategoryTab = () => {
    resetCatForm();
    setCategoryDialogTab("add");
    setCategoryModalOpen(true);
  };

  // Start editing a category
  const handleStartEditCategory = (cat) => {
    setEditingCatId(cat.id);
    setNewCatName(cat.name);
    setNewCatIcon(typeof cat.icon === "string" ? cat.icon : "🍕");
    setCategoryDialogTab("add");
  };

  // Submit Category Form (Add or Edit in MongoDB)
  const handleCategoryFormSubmit = async (e) => {
    e.preventDefault();
    if (savingCategory) return;
    setCategoryFormError("");
    const trimmed = newCatName.trim();
    if (!trimmed) {
      setCategoryFormError("Please enter a category name.");
      return;
    }

    setSavingCategory(true);
    try {
      if (editingCatId) {
        const res = await adminApiRequest(`/menu/categories/${editingCatId}`, {
          method: "PUT",
          body: JSON.stringify({
            name: trimmed,
            icon: newCatIcon,
          }),
        });
        if (res?.category) {
          const updatedCat = normalizeCategory(res.category);
          setCategoryList((prev) =>
            prev.map((c) => (c.id === editingCatId ? updatedCat : c))
          );
          showToast(`Updated "${updatedCat.name}" tab!`);
        }
      } else {
        const res = await adminApiRequest("/menu/categories", {
          method: "POST",
          body: JSON.stringify({
            name: trimmed,
            icon: newCatIcon,
          }),
        });
        if (res?.category) {
          const newCategory = normalizeCategory(res.category);
          setCategoryList((prev) => [...prev, newCategory]);
          setSelectedCategory(newCategory.id);
          showToast(`Created new menu tab "${newCategory.name}"!`);
        }
      }
      notifyMenuUpdated();
      resetCatForm();
      setCategoryDialogTab("manage");
    } catch (err) {
      setCategoryFormError(err.message || "Failed to save category");
    } finally {
      setSavingCategory(false);
    }
  };

  // Delete a category with confirmation modal
  const handleDeleteCategory = (catId, catName) => {
    if (catId === "all") {
      showToast('The "All" tab is the master view and cannot be removed.');
      return;
    }
    setDeleteConfirm({
      open: true,
      type: "category",
      id: catId,
      name: catName,
    });
  };

  // Perform confirmed deletion in MongoDB (for category or dish)
  const handleConfirmDelete = async () => {
    try {
      if (deleteConfirm.type === "category") {
        await adminApiRequest(`/menu/categories/${deleteConfirm.id}`, {
          method: "DELETE",
        });
        setCategoryList((prev) =>
          prev.filter((c) => c.id !== deleteConfirm.id)
        );
        if (selectedCategory === deleteConfirm.id) {
          setSelectedCategory("all");
        }
        showToast(`Category "${deleteConfirm.name}" removed.`);
      } else if (deleteConfirm.type === "dish") {
        await adminApiRequest(`/menu/items/${deleteConfirm.id}`, {
          method: "DELETE",
        });
        setMenuItems((prev) =>
          prev.filter((item) => item.id !== deleteConfirm.id)
        );
        showToast(`Removed "${deleteConfirm.name}" from menu`);
      }
      notifyMenuUpdated();
    } catch (err) {
      showToast(err.message || "Delete failed");
    } finally {
      setDeleteConfirm({ open: false, type: null, id: null, name: "" });
    }
  };

  // Filtered dishes computation
  const filteredItems = menuItems.filter((item) => {
    const matchCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchType = typeFilter === "all" || item.type === typeFilter;
    const matchSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description &&
        item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.category &&
        item.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchType && matchSearch;
  });

  return {
    // Menu items & categories
    menuItems,
    categoryList,
    filteredItems,
    loading,

    // Filters
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    typeFilter,
    setTypeFilter,

    // Action menu dropdown
    activeActionMenuDishId,
    setActiveActionMenuDishId,

    // Toast
    toastMessage,

    // Dish modal & actions
    dishModalOpen,
    setDishModalOpen,
    editingDishId,
    dishForm,
    setDishForm,
    dishFormError,
    savingDish,
    handleOpenAddDish,
    handleOpenEditDish,
    handleDishSubmit,
    handleFileUpload,
    handleFileDrop,
    toggleStock,
    handleDeleteItem,

    // Category modal & actions
    categoryModalOpen,
    setCategoryModalOpen,
    categoryDialogTab,
    setCategoryDialogTab,
    catSearchQuery,
    setCatSearchQuery,
    editingCatId,
    newCatName,
    setNewCatName,
    newCatIcon,
    setNewCatIcon,
    categoryFormError,
    savingCategory,
    handleOpenManageCategories,
    handleOpenAddCategoryTab,
    handleStartEditCategory,
    handleDeleteCategory,
    resetCatForm,
    handleCategoryFormSubmit,

    // Delete dialog
    deleteConfirm,
    setDeleteConfirm,
    handleConfirmDelete,
  };
}
