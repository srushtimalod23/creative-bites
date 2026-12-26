import { useState, useMemo, useEffect } from "react";
import { fetchMenuItems } from "@/lib/api";
import {
  DEFAULT_TASTE_DNA,
  RESET_TASTE_DNA,
  computeTasteArchetype,
  computeMatchedDishes,
} from "@/data/tasteDnaData";

export function useTasteDna({ user, onUpdateTasteDna, onAddToCart, openCart }) {
  const [dna, setDna] = useState(() => user?.tasteDna || DEFAULT_TASTE_DNA);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [menuList, setMenuList] = useState([]);

  useEffect(() => {
    if (user?.tasteDna) {
      setDna(user.tasteDna);
    }
  }, [user?.tasteDna]);

  useEffect(() => {
    const loadMenu = () => {
      fetchMenuItems({ inStock: true })
        .then(setMenuList)
        .catch(() => {});
    };
    loadMenu();
    window.addEventListener("cravebite_menu_updated", loadMenu);
    return () => {
      window.removeEventListener("cravebite_menu_updated", loadMenu);
    };
  }, []);

  const archetype = useMemo(() => computeTasteArchetype(dna), [dna]);
  const matchedDishes = useMemo(
    () => computeMatchedDishes(dna, menuList),
    [dna, menuList]
  );

  const handleSliderChange = (dimension, value) => {
    setDna((prev) => ({ ...prev, [dimension]: Number(value) }));
    setSavedSuccess(false);
  };

  const handleSave = async () => {
    try {
      if (onUpdateTasteDna) {
        await onUpdateTasteDna(dna);
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch {
      setSavedSuccess(false);
    }
  };

  const resetDna = () => {
    setDna(RESET_TASTE_DNA);
    setSavedSuccess(false);
  };

  const handleQuickAdd = (food) => {
    if (onAddToCart) {
      onAddToCart(food);
      if (openCart) openCart();
    }
  };

  return {
    dna,
    savedSuccess,
    archetype,
    matchedDishes,
    handleSliderChange,
    handleSave,
    resetDna,
    handleQuickAdd,
  };
}
