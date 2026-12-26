import React from "react";
import { FiPlus, FiFolderPlus } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function MenuHeader({ onOpenAddDish, onOpenManageCategories }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
          Menu Management
        </h1>
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
          Control live menu dishes, prices, categories, stock availability, and dish photography
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Add / Manage Category Button */}
        <Button
          type="button"
          variant="outline"
          onClick={onOpenManageCategories}
          className="border-stone-200 bg-white text-xs font-bold text-slate-700 shadow-xs hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 sm:text-xs cursor-pointer"
        >
          <FiFolderPlus className="mr-1.5 h-3.5 w-3.5 text-orange-500" />
          Manage & Add Categories
        </Button>

        {/* Add Menu Item Button */}
        <Button
          type="button"
          onClick={onOpenAddDish}
          className="bg-orange-500 text-xs font-bold text-white shadow-md shadow-orange-500/25 hover:bg-orange-600 sm:text-xs cursor-pointer"
        >
          <FiPlus className="mr-1.5 h-4 w-4" />
          Add Menu Item
        </Button>
      </div>
    </div>
  );
}
