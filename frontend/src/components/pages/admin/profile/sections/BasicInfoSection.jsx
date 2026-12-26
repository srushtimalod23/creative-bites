import { useState } from "react";
import {
  Store,
  Sparkles,
  UtensilsCrossed,
  Plus,
  X,
  Info,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const POPULAR_CUISINE_SUGGESTIONS = [
  "Woodfired Pizza",
  "Continental",
  "Italian",
  "Artisanal Bakery",
  "Craft Beverages",
  "Pasta",
  "Specialty Coffee",
  "Desserts",
  "Pan-Asian",
  "Burgers",
];

export default function BasicInfoSection({
  name = "",
  tagline = "",
  cuisineTypes = [],
  onChange = () => {},
  onAddCuisine = () => {},
  onRemoveCuisine = () => {},
}) {
  const [newCuisine, setNewCuisine] = useState("");

  const handleAddSubmit = (e) => {
    if (e) e.preventDefault();
    const trimmed = newCuisine.trim();
    if (!trimmed) return;
    onAddCuisine(trimmed);
    setNewCuisine("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSubmit();
    }
  };

  // Filter suggestions to only those not already selected
  const availableSuggestions = POPULAR_CUISINE_SUGGESTIONS.filter(
    (item) => !cuisineTypes?.includes(item)
  ).slice(0, 5);

  return (
    <Card className="shadow-xs">
      <CardHeader className="border-b pb-4">
        <div>
          <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <Store className="size-4 text-primary shrink-0" />
            <span>Basic Restaurant Info</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Public brand identity, signature tagline, and culinary categories
          </CardDescription>
        </div>
        <CardAction>
          <Badge variant="outline" className="text-[11px] font-medium gap-1 text-muted-foreground">
            <UtensilsCrossed className="size-3" />
            <span>{cuisineTypes?.length || 0} Specialties</span>
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-5 pt-4 text-xs">
        {/* Restaurant Name Field */}
        <div className="space-y-1.5">
          <Label
            htmlFor="restaurant-name"
            className="text-xs font-semibold flex items-center gap-1.5"
          >
            <Store className="size-3.5 text-muted-foreground shrink-0" />
            <span>Restaurant Name</span>
            <span className="text-destructive">*</span>
          </Label>
          <Input
            id="restaurant-name"
            type="text"
            value={name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="e.g. The Rustic Spice Bistro"
            required
            className="text-xs"
          />
          <p className="text-[11px] text-muted-foreground">
            The legal trading name displayed across discovery, receipts, and order tracking.
          </p>
        </div>

        {/* Store Tagline / Bio Field */}
        <div className="space-y-1.5">
          <Label
            htmlFor="restaurant-tagline"
            className="text-xs font-semibold flex items-center gap-1.5"
          >
            <Sparkles className="size-3.5 text-muted-foreground shrink-0" />
            <span>Store Tagline / Bio</span>
          </Label>
          <Input
            id="restaurant-tagline"
            type="text"
            value={tagline}
            onChange={(e) => onChange("tagline", e.target.value)}
            placeholder="e.g. Authentic Woodfire Gourmet & Artisanal Continental Kitchen"
            className="text-xs"
          />
          <p className="text-[11px] text-muted-foreground">
            A memorable catchphrase or culinary mission statement featured on guest discovery cards.
          </p>
        </div>

        <Separator />

        {/* Cuisines Specialties Tag Manager */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold flex items-center gap-1.5">
              <UtensilsCrossed className="size-3.5 text-muted-foreground shrink-0" />
              <span>Cuisine Specialties & Tags</span>
            </Label>
            <span className="text-[11px] text-muted-foreground">
              {cuisineTypes?.length || 0} added
            </span>
          </div>

          {/* Active Cuisines Badges */}
          <div className="flex flex-wrap gap-1.5 min-h-[32px] items-center">
            {cuisineTypes?.map((cuisine) => (
              <Badge
                key={cuisine}
                variant="secondary"
                className="gap-1.5 py-1 px-2.5 text-xs font-medium transition-colors hover:bg-secondary/80 group"
              >
                <span>{cuisine}</span>
                <button
                  type="button"
                  onClick={() => onRemoveCuisine(cuisine)}
                  className="ml-0.5 inline-flex size-3.5 items-center justify-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors cursor-pointer"
                  aria-label={`Remove ${cuisine}`}
                >
                  <X className="size-2.5" />
                </button>
              </Badge>
            ))}

            {(!cuisineTypes || cuisineTypes.length === 0) && (
              <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground bg-muted/20">
                <UtensilsCrossed className="size-3.5 opacity-60" />
                <span>No cuisine tags added yet. Enter below or choose from suggestions.</span>
              </div>
            )}
          </div>

          {/* Add Cuisine Input + Button */}
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Add cuisine tag (e.g. Sourdough, Neapolitan Pizza, Tapas)"
              value={newCuisine}
              onChange={(e) => setNewCuisine(e.target.value)}
              onKeyDown={handleKeyDown}
              className="h-8 text-xs"
            />
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleAddSubmit}
              disabled={!newCuisine.trim()}
              className="h-8 px-3 text-xs font-medium cursor-pointer shrink-0"
            >
              <Plus className="mr-1 size-3.5" /> Add Tag
            </Button>
          </div>

          {/* Quick Add Suggestions */}
          {availableSuggestions.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-medium text-muted-foreground">
                Suggested tags:
              </span>
              <div className="flex flex-wrap gap-1.5 items-center">
                {availableSuggestions.map((suggestion) => (
                  <Badge
                    key={suggestion}
                    variant="outline"
                    onClick={() => onAddCuisine(suggestion)}
                    className="cursor-pointer gap-1 text-[11px] font-normal hover:bg-secondary hover:text-secondary-foreground transition-all active:scale-95"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onAddCuisine(suggestion);
                      }
                    }}
                  >
                    <Plus className="size-2.5 text-muted-foreground" />
                    <span>{suggestion}</span>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t bg-muted/20 px-4 py-2.5 text-[11px] text-muted-foreground flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Info className="size-3.5 text-muted-foreground shrink-0" />
          <span>Updates sync directly to your customer-facing digital storefront profile.</span>
        </div>
      </CardFooter>
    </Card>
  );
}

