import { FiFolderPlus, FiFolder, FiEdit2, FiPlus } from "react-icons/fi";
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CategoryModalHeader({
  categoryDialogTab,
  setCategoryDialogTab,
  categoryCount,
  editingCatId,
  onResetCatForm,
}) {
  return (
    <DialogHeader className="px-6 pt-5 pb-3 border-b border-stone-200/80 bg-stone-50/50">
      <div className="flex items-center justify-between">
        <div>
          <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FiFolderPlus className="size-5 text-orange-500" />
            Manage & Add Categories
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500 mt-0.5">
            Organize your menu tabs and create custom categories for your menu.
          </DialogDescription>
        </div>
      </div>

      {/* Segmented Dialog Tabs Bar using Shadcn Button and Badge */}
      <div className="flex items-center gap-1 rounded-xl bg-stone-200/70 p-1 mt-3">
        <Button
          type="button"
          variant={categoryDialogTab === "manage" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCategoryDialogTab("manage")}
          className={`flex-1 gap-1.5 rounded-lg py-2 text-xs font-bold transition-all cursor-pointer h-8 ${
            categoryDialogTab === "manage"
              ? "bg-white text-orange-600 shadow-xs hover:bg-white hover:text-orange-600"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          <FiFolder className="size-3.5" />
          <span>All Categories</span>
          <Badge
            variant="secondary"
            className="bg-stone-100 text-slate-600 text-[10px] px-1.5 py-0 font-bold border-none"
          >
            {categoryCount}
          </Badge>
        </Button>

        <Button
          type="button"
          variant={categoryDialogTab === "add" ? "default" : "ghost"}
          size="sm"
          onClick={() => {
            if (categoryDialogTab !== "add") onResetCatForm();
            setCategoryDialogTab("add");
          }}
          className={`flex-1 gap-1.5 rounded-lg py-2 text-xs font-bold transition-all cursor-pointer h-8 ${
            categoryDialogTab === "add"
              ? "bg-white text-orange-600 shadow-xs hover:bg-white hover:text-orange-600"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          {editingCatId ? (
            <>
              <FiEdit2 className="size-3.5 text-orange-500" />
              <span>Edit Category</span>
            </>
          ) : (
            <>
              <FiPlus className="size-3.5 text-orange-500" />
              <span>Category Name</span>
            </>
          )}
        </Button>
      </div>
    </DialogHeader>
  );
}
