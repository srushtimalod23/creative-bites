import { useMemo } from "react";

export function useCategoryModal({
  categoryList = [],
  catSearchQuery = "",
  menuItems = [],
}) {
  const filteredCategories = useMemo(() => {
    if (!catSearchQuery) return categoryList;
    const query = catSearchQuery.toLowerCase();
    return categoryList.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        (c.badge && c.badge.toLowerCase().includes(query))
    );
  }, [categoryList, catSearchQuery]);

  const getDishCount = (catId) => {
    if (catId === "all") return menuItems.length;
    return menuItems.filter((item) => item.category === catId).length;
  };

  return {
    filteredCategories,
    getDishCount,
  };
}

export default useCategoryModal;
