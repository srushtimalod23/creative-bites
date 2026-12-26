import { useRef } from "react";
import { FiCamera, FiCalendar, FiStar, FiUsers } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function ProfileHeroBanner({
  bannerImage,
  logoImage,
  name,
  establishedYear,
  totalReviews,
  rating,
  onImageSelect,
}) {
  const coverInputRef = useRef(null);
  const logoInputRef = useRef(null);

  const initials = name
    ? name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
    : "LP";

  return (
    <Card className="overflow-hidden border-stone-200/80 bg-white shadow-xs">
      {/* Banner Cover Image */}
      <div className="relative h-48 w-full bg-stone-100 sm:h-56">
        <img
          src={bannerImage}
          alt={name ? `${name} Cover` : "Restaurant Cover"}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Hidden Cover Input & Shadcn Button Trigger */}
        <input
          ref={coverInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => onImageSelect("cover", e)}
          className="hidden"
        />
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => coverInputRef.current?.click()}
          className="absolute top-4 right-4 z-10 gap-1.5 rounded-lg border border-white/20 bg-black/60 px-3 text-xs font-semibold text-white shadow-md backdrop-blur-md hover:bg-black/80 hover:text-white cursor-pointer transition-all"
        >
          <FiCamera className="size-3.5" />
          <span>Edit Cover</span>
        </Button>
      </div>

      {/* Profile Bar wrapped in CardContent */}
      <CardContent className="px-6 pb-6 pt-0">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            {/* Profile Avatar with Camera Button using Shadcn Avatar */}
            <div className="relative -mt-12 sm:-mt-14 shrink-0">
              <Avatar className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border-4 border-white bg-white shadow-xl ring-1 ring-black/5">
                <AvatarImage
                  src={logoImage}
                  alt={name || "Restaurant Logo"}
                  className="rounded-xl object-cover"
                />
                <AvatarFallback className="rounded-xl bg-orange-100 text-orange-700 text-lg font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>

              {/* Hidden Logo Input & Shadcn Icon Button Trigger */}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => onImageSelect("logo", e)}
                className="hidden"
              />
              <Button
                type="button"
                size="icon-sm"
                onClick={() => logoInputRef.current?.click()}
                className="absolute bottom-1 right-1 rounded-xl border-2 border-white bg-orange-500 text-white shadow-md hover:bg-orange-600 hover:scale-110 active:scale-95 transition-all cursor-pointer"
                title="Change Profile Photo"
              >
                <FiCamera className="size-3.5 sm:size-4" />
              </Button>
            </div>

            {/* Restaurant Name, Rating, and Metadata Badges */}
            <div className="pt-2 sm:pt-0 sm:pb-1 space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {name || "Restaurant Name"}
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                {establishedYear && (
                  <Badge
                    variant="secondary"
                    className="gap-1 bg-stone-100 text-slate-700 text-[11px] font-semibold"
                  >
                    <FiCalendar className="size-3 text-slate-400" />
                    <span>Est. {establishedYear}</span>
                  </Badge>
                )}

                {rating && (
                  <Badge
                    variant="outline"
                    className="gap-1 border-amber-200 bg-amber-50/60 text-amber-800 text-[11px] font-semibold"
                  >
                    <FiStar className="size-3 fill-amber-400 text-amber-500" />
                    <span>{rating}</span>
                  </Badge>
                )}

                {totalReviews != null && (
                  <>
                    <Separator orientation="vertical" className="hidden sm:block h-3 bg-stone-200" />
                    <Badge
                      variant="outline"
                      className="gap-1 border-stone-200 bg-stone-50/70 text-slate-600 text-[11px] font-medium"
                    >
                      <FiUsers className="size-3 text-slate-400" />
                      <span>{totalReviews} happy customers</span>
                    </Badge>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Live Kitchen Status Badge */}
          <div className="hidden sm:flex items-center gap-2 sm:pb-1">
            <Badge
              variant="outline"
              className="inline-flex items-center gap-1.5 rounded-full border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-xs"
            >
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              Kitchen Live
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
