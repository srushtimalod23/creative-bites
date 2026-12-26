import { useState } from "react";
import { AlertTriangle, Heart, Plus, Trash2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function FavoriteSheet({
  favorites,
  open,
  onOpenChange,
  onToggleFavorite,
  onAddToCart,
}) {
  const [deleteItem, setDeleteItem] = useState(null);

  const handleAddToCart = (food) => {
    onAddToCart(food);
    onToggleFavorite(food);
    onOpenChange(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteItem) return;

    onToggleFavorite(deleteItem);
    setDeleteItem(null);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          className="flex h-full w-full max-w-107.5 flex-col overflow-hidden border-l border-stone-200 bg-stone-50 p-0 sm:max-w-md"
        >
          {/* Header */}
          <SheetHeader className="shrink-0 border-b border-stone-200 bg-white px-3.5 py-3.5 sm:px-5 sm:py-4 md:py-5">
            <SheetTitle className="flex items-center gap-2.5 text-base font-black text-slate-900 sm:gap-3 sm:text-lg">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 sm:h-10 sm:w-10">
                <Heart size={17} fill="currentColor" className="size-4.25 sm:size-4.75" />
              </div>

              <span className="min-w-0 truncate">My Favorites</span>

              <Badge className="h-auto shrink-0 rounded-full border-transparent bg-orange-100 px-2 py-1 text-[10px] font-bold text-orange-600 shadow-none hover:bg-orange-100 sm:px-2.5 sm:py-1 sm:text-xs">
                {favorites.length}
              </Badge>
            </SheetTitle>
          </SheetHeader>

          {/* Favorites */}
          {favorites.length === 0 ? (
            <div className="flex min-h-0 flex-1 items-center justify-center px-5 sm:px-6">
              <div className="w-full max-w-70 text-center sm:max-w-xs">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-400 sm:h-16 sm:w-16">
                  <Heart size={25} className="sm:h-7 sm:w-7" />
                </div>

                <h3 className="mt-4 text-base font-black text-slate-900 sm:mt-5 sm:text-lg">
                  No favorites yet
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-slate-500 sm:text-xs sm:leading-5.5 md:text-sm md:leading-6">
                  Tap the heart on any dish you love and it will appear here.
                </p>
              </div>
            </div>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto p-2.5 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:p-3 md:p-4">
              <div className="space-y-2 sm:space-y-2.5 md:space-y-3">
                {favorites.map((food) => (
                  <div
                    key={food.id}
                    className="flex gap-2.5 rounded-xl border border-stone-200 bg-white p-2.5 shadow-sm transition-all duration-300 hover:border-orange-100 hover:shadow-md sm:gap-3 sm:rounded-2xl sm:p-3"
                  >
                    {/* Image */}
                    <img
                      src={food.image}
                      alt={food.name}
                      className="h-15.5 w-15.5 shrink-0 rounded-lg object-cover sm:h-18 sm:w-18 sm:rounded-xl md:h-20 md:w-20"
                    />

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-1 text-[11px] font-black leading-4 text-slate-900 sm:text-xs sm:leading-4.5 md:text-sm">
                            {food.name}
                          </h3>

                          <p className="mt-0.5 line-clamp-2 text-[9px] leading-3.5 text-slate-500 sm:mt-1 sm:line-clamp-1 sm:text-[10px] sm:leading-4 md:text-xs">
                            {food.description}
                          </p>
                        </div>

                        {/* Remove Favorite */}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteItem(food)}
                          aria-label={`Remove ${food.name} from favorites`}
                          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg p-0 text-red-500 transition-all duration-200 hover:bg-red-50 hover:text-red-500 active:scale-95 sm:h-8 sm:w-8"
                        >
                          <Trash2 size={13} className="size-3.25 sm:size-3.75" />
                        </Button>
                      </div>

                      {/* Bottom */}
                      <div className="mt-2 flex items-center justify-between gap-2 sm:mt-2.5 md:mt-3">
                        <p className="shrink-0 text-xs font-black text-slate-950 sm:text-sm md:text-base">
                          ₹{food.price}
                        </p>

                        {/* Add To Cart */}
                        <Button
                          type="button"
                          onClick={() => handleAddToCart(food)}
                          className="relative z-50 h-8 shrink-0 cursor-pointer gap-1 rounded-lg bg-orange-500 px-2.5 text-[9px] font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-200 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 active:scale-95 sm:h-9 sm:gap-1.5 sm:px-3 sm:text-[10px] md:text-xs"
                        >
                          <Plus size={12} strokeWidth={2.5} className="size-3 sm:size-3.5" />
                          <span>Add to Cart</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          {favorites.length > 0 && (
            <div className="shrink-0 border-t border-stone-200 bg-white p-2.5 sm:p-3 md:p-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white text-[11px] font-bold text-slate-700 shadow-none transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500 active:scale-[0.98] sm:h-10 sm:text-xs md:h-11 md:text-sm"
              >
                <X size={14} className="size-3.5 sm:size-4" />
                <span>Continue Browsing</span>
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation */}
      <AlertDialog
        open={Boolean(deleteItem)}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setDeleteItem(null);
          }
        }}
      >
        <AlertDialogContent className="w-[calc(100%-1.25rem)] max-w-[calc(100%-1.25rem)] rounded-2xl border-stone-200 bg-white px-4 py-5 sm:w-[calc(100%-2rem)] sm:max-w-md sm:px-6 sm:py-6">
          <AlertDialogHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 sm:h-11 sm:w-11">
              <AlertTriangle size={19} className="sm:h-5.25 sm:w-5.25" />
            </div>

            <AlertDialogTitle className="text-base font-black text-slate-900 sm:text-lg">
              Remove from favorites?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-[11px] leading-5 text-slate-500 sm:text-xs sm:leading-5.5 md:text-sm md:leading-6">
              Are you sure you want to remove{" "}
              <span className="font-bold text-slate-700">{deleteItem?.name}</span>{" "}
              from your favorites?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-3 flex-row gap-2 sm:mt-2 sm:justify-end">
            <AlertDialogCancel
              onClick={() => setDeleteItem(null)}
              className="mt-0 h-9 flex-1 cursor-pointer rounded-xl border-stone-200 px-3 text-[11px] font-bold text-slate-700 hover:bg-stone-50 sm:mt-0 sm:h-10 sm:flex-none sm:px-4 sm:text-xs md:text-sm"
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="h-9 flex-1 cursor-pointer rounded-xl bg-red-500 px-3 text-[11px] font-bold text-white hover:bg-red-600 sm:h-10 sm:flex-none sm:px-4 sm:text-xs md:text-sm"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
