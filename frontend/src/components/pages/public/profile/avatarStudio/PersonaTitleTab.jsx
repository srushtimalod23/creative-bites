import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PersonaTitleTab({
  user,
  currentTheme,
  currentAvatar,
  selectedTitle,
  setSelectedTitle,
  titleSuggestions,
}) {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-black text-slate-900">
          Custom Foodie Title & Profile Badge
        </h4>
        <p className="text-xs text-slate-500">
          Show off your culinary attitude on your CraveBite VIP membership card.
        </p>
      </div>

      {/* Live Preview Card */}
      <Card
        className={`rounded-2xl bg-linear-to-r ${currentTheme.bgClass} p-4 text-white shadow-md transition-all border-0 ring-0 gap-0`}
      >
        <Badge
          variant="outline"
          className="border-0 bg-transparent p-0 text-[9px] font-black uppercase tracking-wider text-white/70"
        >
          Live Banner Preview
        </Badge>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-sm backdrop-blur-md">
            <span>{currentAvatar.emoji}</span>
          </div>
          <div>
            <p className="text-base font-black">
              {user?.firstName || "Srushti"} {user?.lastName || "Malod"}
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <Badge
                variant="outline"
                className="h-auto rounded-full border border-white/40 bg-white/25 px-2.5 py-0.5 text-xs font-bold text-white shadow-xs backdrop-blur-md"
              >
                {selectedTitle || "Foodie Explorer"}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Title Input */}
      <div>
        <Label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-slate-700">
          Type Your Custom Title
        </Label>
        <Input
          type="text"
          value={selectedTitle}
          onChange={(e) => setSelectedTitle(e.target.value)}
          placeholder="e.g. Master of Truffle Pizza"
          className="h-11 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 text-xs font-bold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 sm:text-sm"
        />
      </div>

      {/* Suggestions */}
      <div>
        <Label className="block text-xs font-bold text-slate-600 mb-2">
          Or pick a fun suggestion:
        </Label>
        <div className="flex flex-wrap gap-2">
          {titleSuggestions.map((title) => (
            <Button
              key={title}
              type="button"
              variant="ghost"
              onClick={() => setSelectedTitle(title)}
              className={`h-auto cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                selectedTitle === title
                  ? "border-orange-500 bg-orange-50 text-orange-600 font-bold hover:bg-orange-100 hover:text-orange-600"
                  : "border-stone-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50/50"
              }`}
            >
              {title}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
