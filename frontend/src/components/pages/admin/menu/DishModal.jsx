import { useRef } from "react";
import {
  FiImage,
  FiUploadCloud,
  FiCheck,
  FiClock,
} from "react-icons/fi";
import { Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { CATEGORY_EMOJI_OPTIONS } from "./menuConstants";

export default function DishModal({
  open,
  onOpenChange,
  editingDishId,
  dishForm,
  setDishForm,
  dishFormError = "",
  savingDish = false,
  categoryList,
  onSubmit,
  onFileUpload,
  onFileDrop,
}) {
  const fileInputRef = useRef(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        className="sm:max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden p-5 sm:p-7"
      >
        <DialogHeader>
          <DialogTitle className="text-lg font-black text-slate-900">
            {editingDishId ? "Edit Menu Dish" : "Add New Dish to Menu"}
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Upload an appetizing food photo, enter dish specifications, and preview before publishing.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4 pt-2">
          {/* 2-Column Responsive Layout: Upload Image (Left) & Preview + Form (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left Column (6 cols): Dish Image Upload & Name/Description */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
                  <FiImage className="size-3.5 text-orange-500" />
                  Upload Dish Image
                </Label>
                {dishForm.image && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setDishForm((prev) => ({ ...prev, image: "" }))}
                    className="h-auto p-0 text-[11px] font-semibold text-red-500 hover:text-red-700 hover:bg-transparent transition cursor-pointer"
                  >
                    Remove Photo
                  </Button>
                )}
              </div>

              {/* Upload Image Zone */}
              {dishForm.image ? (
                <Card className="relative rounded-xl border border-stone-200 bg-stone-50/70 p-3 flex-row items-center gap-3 shadow-none">
                  <img
                    src={dishForm.image}
                    alt="Uploaded preview"
                    className="size-16 rounded-lg object-cover border border-stone-200 shadow-xs shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-slate-800 flex items-center gap-1">
                      <FiCheck className="size-3.5 text-emerald-600 stroke-[3]" />
                      Dish photo selected
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Photo ready for menu card
                    </p>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={onFileUpload}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-1 h-6 px-1.5 gap-1 text-[11px] font-bold text-orange-600 hover:text-orange-700 hover:bg-orange-50 cursor-pointer"
                    >
                      <FiUploadCloud className="size-3.5" />
                      <span>Change photo</span>
                    </Button>
                  </div>
                </Card>
              ) : (
                <Card
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onFileDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-stone-50/70 p-6 text-center hover:border-orange-500 hover:bg-orange-50/30 transition cursor-pointer group shadow-none"
                >
                  <div className="flex size-11 items-center justify-center rounded-full bg-orange-100 text-orange-500 group-hover:scale-110 transition-transform mb-2">
                    <FiUploadCloud className="size-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    Click or drop dish photo to upload
                  </span>
                  <div className="mt-1 flex items-center gap-1.5">
                    <Badge variant="outline" className="text-[10px] text-slate-500 border-stone-200 bg-white">
                      PNG, JPG, WebP
                    </Badge>
                    <span className="text-[10px] text-slate-400">up to 5MB</span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={onFileUpload}
                    className="hidden"
                  />
                </Card>
              )}

              {/* Form Fields: Dish Name & Description */}
              <div className="space-y-3 pt-1">
                <div>
                  <Label htmlFor="dish-name" className="font-semibold text-slate-700 text-xs">
                    Dish Name *
                  </Label>
                  <Input
                    id="dish-name"
                    type="text"
                    placeholder="e.g. Sourdough Garlic Bread"
                    value={dishForm.name}
                    onChange={(e) =>
                      setDishForm({ ...dishForm, name: e.target.value })
                    }
                    required
                    className="mt-1 text-xs"
                  />
                </div>

                <div>
                  <Label htmlFor="dish-description" className="font-semibold text-slate-700 text-xs">
                    Description
                  </Label>
                  <Input
                    id="dish-description"
                    type="text"
                    placeholder="Crispy, wood-fired artisan loaf with herb butter"
                    value={dishForm.description}
                    onChange={(e) =>
                      setDishForm({ ...dishForm, description: e.target.value })
                    }
                    className="mt-1 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): Live Dish Card Preview & Remaining Details */}
            <div className="md:col-span-6 space-y-3.5 border-t md:border-t-0 md:border-l border-stone-200 md:pl-6 pt-3 md:pt-0">
              {/* Live Card Preview Box */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="size-3.5 text-orange-500" />
                    Live Card Preview
                  </span>
                  <Badge
                    variant="secondary"
                    className="text-[10px] font-semibold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border-none shadow-none font-normal"
                  >
                    Customer View
                  </Badge>
                </div>

                {/* Rendered Dish Card Live Preview */}
                <Card className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs p-0 gap-0">
                  <div className="relative h-36 w-full bg-stone-100 overflow-hidden">
                    {dishForm.image ? (
                      <img
                        src={dishForm.image}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-stone-100 text-stone-400">
                        <FiImage className="size-7 text-stone-300 mb-1" />
                        <span className="text-[10px] font-medium text-stone-400">
                          Upload a photo to preview
                        </span>
                      </div>
                    )}
                    <div className="absolute top-2 left-2 flex items-center gap-1">
                      <span
                        className={`flex size-4 items-center justify-center rounded border bg-white p-0.5 ${
                          dishForm.type === "veg" ? "border-emerald-500" : "border-red-500"
                        }`}
                      >
                        <span
                          className={`size-1.5 rounded-full ${
                            dishForm.type === "veg" ? "bg-emerald-500" : "bg-red-500"
                          }`}
                        />
                      </span>
                      {dishForm.popular && (
                        <Badge className="rounded bg-orange-500 px-1.5 py-0.2 text-[9px] font-bold text-white border-none shadow-xs">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <Badge
                      variant="secondary"
                      className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-semibold text-white border-none shadow-none font-normal flex items-center gap-1"
                    >
                      <FiClock className="size-2.5" />
                      <span>{dishForm.time || "15-20 min"}</span>
                    </Badge>
                  </div>
                  <CardContent className="p-2.5 space-y-1">
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-bold text-slate-900 text-xs truncate">
                        {dishForm.name || "Dish Name"}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                      {dishForm.description || "Freshly cooked to perfection"}
                    </CardDescription>
                    <Separator className="mt-2 bg-stone-100" />
                    <div className="pt-1.5 flex items-center justify-between">
                      <span className="text-xs font-black text-slate-900">
                        ₹{dishForm.price || "0"}
                      </span>
                      <Badge
                        variant="secondary"
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded border-none shadow-none ${
                          dishForm.inStock !== false
                            ? "text-emerald-600 bg-emerald-50"
                            : "text-red-600 bg-red-50"
                        }`}
                      >
                        {dishForm.inStock !== false ? "In Stock" : "Sold Out"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Form Controls: Price & Category */}
              <div className="space-y-2.5 pt-1">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <Label htmlFor="dish-price" className="font-semibold text-slate-700 text-xs">
                      Price (₹) *
                    </Label>
                    <Input
                      id="dish-price"
                      type="number"
                      min="1"
                      step="1"
                      placeholder="249"
                      value={dishForm.price}
                      onChange={(e) =>
                        setDishForm({ ...dishForm, price: e.target.value })
                      }
                      required
                      className="mt-1 text-xs"
                    />
                  </div>

                  <div>
                    <Label htmlFor="dish-category" className="font-semibold text-slate-700 text-xs">
                      Category *
                    </Label>
                    <select
                      id="dish-category"
                      value={dishForm.category}
                      onChange={(e) =>
                        setDishForm({ ...dishForm, category: e.target.value })
                      }
                      className="mt-1 h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
                    >
                      {categoryList
                        .filter((c) => c.id !== "all")
                        .map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      <option value="__new__">+ Create New Category</option>
                    </select>
                  </div>
                </div>

                {dishForm.category === "__new__" && (
                  <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-2.5 space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <Label htmlFor="new-dish-category" className="font-semibold text-slate-700 text-[11px]">
                          New Category Name *
                        </Label>
                        <Input
                          id="new-dish-category"
                          type="text"
                          placeholder="e.g. Pizza, Biryani, Desserts"
                          value={dishForm.newCategoryName || ""}
                          onChange={(e) =>
                            setDishForm({ ...dishForm, newCategoryName: e.target.value })
                          }
                          required
                          className="mt-1 h-8 bg-white text-xs"
                        />
                      </div>
                      <div>
                        <Label htmlFor="new-dish-cat-icon" className="font-semibold text-slate-700 text-[11px]">
                          Icon
                        </Label>
                        <select
                          id="new-dish-cat-icon"
                          value={dishForm.newCategoryIcon || "🍽️"}
                          onChange={(e) =>
                            setDishForm({ ...dishForm, newCategoryIcon: e.target.value })
                          }
                          className="mt-1 h-8 w-full rounded-md border border-input bg-white px-2 text-xs cursor-pointer"
                        >
                          <option value="🍽️">🍽️ General</option>
                          {CATEGORY_EMOJI_OPTIONS.slice(0, 12).map((emoji) => (
                            <option key={emoji} value={emoji}>
                              {emoji}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Food Type & Prep Time */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <Label htmlFor="dish-type" className="font-semibold text-slate-700 text-xs">
                      Food Type
                    </Label>
                    <select
                      id="dish-type"
                      value={dishForm.type}
                      onChange={(e) =>
                        setDishForm({ ...dishForm, type: e.target.value })
                      }
                      className="mt-1 h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
                    >
                      <option value="veg">Vegetarian (Veg)</option>
                      <option value="non-veg">Non-Vegetarian</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="dish-time" className="font-semibold text-slate-700 text-xs">
                      Prep Time
                    </Label>
                    <Input
                      id="dish-time"
                      type="text"
                      placeholder="15-20 min"
                      value={dishForm.time}
                      onChange={(e) =>
                        setDishForm({ ...dishForm, time: e.target.value })
                      }
                      className="mt-1 text-xs"
                    />
                  </div>
                </div>

                {/* Popular & In-Stock Toggles */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Label htmlFor="dish-popular" className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      id="dish-popular"
                      checked={dishForm.popular}
                      onCheckedChange={(checked) =>
                        setDishForm({ ...dishForm, popular: Boolean(checked) })
                      }
                      className="size-4 rounded border-stone-300 text-orange-500 focus:ring-orange-400"
                    />
                    <span className="text-xs font-semibold text-slate-700">
                      Mark as &quot;Chef Special / Popular&quot;
                    </span>
                  </Label>

                  <Label htmlFor="dish-instock" className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      id="dish-instock"
                      checked={dishForm.inStock !== false}
                      onCheckedChange={(checked) =>
                        setDishForm({ ...dishForm, inStock: Boolean(checked) })
                      }
                      className="size-4 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-semibold text-slate-700">
                      Available (In Stock)
                    </span>
                  </Label>
                </div>
              </div>
            </div>
          </div>

          {dishFormError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
              {dishFormError}
            </div>
          )}

          <DialogFooter className="mt-4 flex gap-2 border-t border-stone-100 py-3.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={savingDish}
              onClick={() => onOpenChange(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={savingDish}
              className="bg-orange-500 text-white hover:bg-orange-600 text-xs font-bold px-4 disabled:opacity-60"
            >
              {savingDish
                ? "Saving..."
                : editingDishId
                  ? "Update Dish"
                  : "Save to Live Menu"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
