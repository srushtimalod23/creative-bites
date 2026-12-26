import { useMenuManagement } from "./useMenuManagement";
import MenuToast from "./MenuToast";
import MenuHeader from "./MenuHeader";
import MenuCategoryFilter from "./MenuCategoryFilter";
import MenuGrid from "./MenuGrid";
import DishModal from "./DishModal";
import CategoryModal from "./CategoryModal";
import DeleteConfirmDialog from "./DeleteConfirmDialog";

export default function AdminMenuContent() {
  const {
    // Menu items & categories
    menuItems,
    categoryList,
    filteredItems,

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
  } = useMenuManagement();

  return (
    <div className="space-y-5">
      {/* Toast Notification */}
      <MenuToast message={toastMessage} />

      {/* Top Header Section */}
      <MenuHeader
        onOpenAddDish={handleOpenAddDish}
        onOpenManageCategories={handleOpenManageCategories}
      />

      {/* Categories Bar & Search Strip */}
      <MenuCategoryFilter
        categoryList={categoryList}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        menuItems={menuItems}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        onOpenAddCategoryTab={handleOpenAddCategoryTab}
      />

      {/* Dishes Grid / Empty State */}
      <MenuGrid
        filteredItems={filteredItems}
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery("")}
        onOpenAddDish={handleOpenAddDish}
        onToggleStock={toggleStock}
        activeActionMenuDishId={activeActionMenuDishId}
        setActiveActionMenuDishId={setActiveActionMenuDishId}
        onOpenEditDish={handleOpenEditDish}
        onDeleteItem={handleDeleteItem}
      />

      {/* Add / Edit Menu Item Dialog with Image Picker & Live Preview */}
      <DishModal
        open={dishModalOpen}
        onOpenChange={setDishModalOpen}
        editingDishId={editingDishId}
        dishForm={dishForm}
        setDishForm={setDishForm}
        dishFormError={dishFormError}
        savingDish={savingDish}
        categoryList={categoryList}
        onSubmit={handleDishSubmit}
        onFileUpload={handleFileUpload}
        onFileDrop={handleFileDrop}
      />

      {/* Add / Manage Categories Dialog */}
      <CategoryModal
        open={categoryModalOpen}
        onOpenChange={setCategoryModalOpen}
        categoryDialogTab={categoryDialogTab}
        setCategoryDialogTab={setCategoryDialogTab}
        categoryList={categoryList}
        catSearchQuery={catSearchQuery}
        setCatSearchQuery={setCatSearchQuery}
        editingCatId={editingCatId}
        newCatName={newCatName}
        setNewCatName={setNewCatName}
        newCatIcon={newCatIcon}
        setNewCatIcon={setNewCatIcon}
        categoryFormError={categoryFormError}
        savingCategory={savingCategory}
        menuItems={menuItems}
        onStartEditCategory={handleStartEditCategory}
        onDeleteCategory={handleDeleteCategory}
        onResetCatForm={resetCatForm}
        onSubmit={handleCategoryFormSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        deleteConfirm={deleteConfirm}
        onOpenChange={(open) => {
          if (!open) setDeleteConfirm({ open: false, type: null, id: null, name: "" });
        }}
        onCancel={() => setDeleteConfirm({ open: false, type: null, id: null, name: "" })}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
