import { Dialog, DialogContent } from "@/components/ui/dialog";
import CategoryModalHeader from "./CategoryModalHeader";
import CategoryManageTab from "./CategoryManageTab";
import CategoryFormTab from "./CategoryFormTab";
import { useCategoryModal } from "./useCategoryModal";

export default function CategoryModal({
  open,
  onOpenChange,
  categoryDialogTab,
  setCategoryDialogTab,
  categoryList = [],
  catSearchQuery,
  setCatSearchQuery, 
  editingCatId,
  newCatName,
  setNewCatName,
  newCatIcon,
  setNewCatIcon,
  categoryFormError = "",
  savingCategory = false,
  menuItems = [],
  onStartEditCategory,
  onDeleteCategory,
  onResetCatForm,
  onSubmit,
}) {
  const { filteredCategories, getDishCount } = useCategoryModal({
    categoryList,
    catSearchQuery,
    menuItems,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
        {/* Modal Header */}
        <CategoryModalHeader
          categoryDialogTab={categoryDialogTab}
          setCategoryDialogTab={setCategoryDialogTab}
          categoryCount={categoryList.length}
          editingCatId={editingCatId}
          onResetCatForm={onResetCatForm}
        />

        {/* Modal Body Container */}
        <div
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="flex-1 overflow-y-auto px-6 py-5 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* TAB 1: ACTIVE TABS MANAGEMENT */}
          {categoryDialogTab === "manage" && (
            <CategoryManageTab
              catSearchQuery={catSearchQuery}
              setCatSearchQuery={setCatSearchQuery}
              filteredCategories={filteredCategories}
              getDishCount={getDishCount}
              onStartEditCategory={onStartEditCategory}
              onDeleteCategory={onDeleteCategory}
              onResetCatForm={onResetCatForm}
              setCategoryDialogTab={setCategoryDialogTab}
            />
          )}

          {/* TAB 2: ADD / EDIT CATEGORY TAB */}
          {categoryDialogTab === "add" && (
            <CategoryFormTab
              editingCatId={editingCatId}
              newCatName={newCatName}
              setNewCatName={setNewCatName}
              newCatIcon={newCatIcon}
              setNewCatIcon={setNewCatIcon}
              categoryFormError={categoryFormError}
              savingCategory={savingCategory}
              onResetCatForm={onResetCatForm}
              onOpenChange={onOpenChange}
              onSubmit={onSubmit}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
