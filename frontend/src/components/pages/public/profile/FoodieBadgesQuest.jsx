import { motion } from "framer-motion";
import { Crown, CheckCircle2, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useFoodieBadges } from "@/hooks/useFoodieBadges";

/* =========================================================
   QUEST TIER PROGRESS CARD
========================================================= */

function QuestTierProgressCard({
  tierTitle,
  levelTitle,
  currentXp,
  targetXp,
  progressPercent,
  remainingXp,
  nextTier,
}) {
  return (
    <Card className="overflow-hidden rounded-2xl border border-stone-200 bg-linear-to-r from-stone-900 via-neutral-900 to-stone-950 p-6 text-white shadow-xl">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="border-amber-400/40 bg-amber-500/20 text-xs font-black text-amber-300">
              <Crown size={13} className="mr-1.5" />
              {tierTitle}
            </Badge>
            <span className="text-xs text-stone-400">• {levelTitle}</span>
          </div>

          <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl">
            CraveBite Hall of Fame & Quests
          </h3>
          <p className="max-w-lg text-xs text-stone-300 sm:text-sm">
            Earn XP with every bite! Complete quests to unlock higher VIP tiers,
            secret menu tastings, and permanent discounts.
          </p>
        </div>

        {/* XP Progress Bar Gauge */}
        <div className="w-full rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md sm:w-72">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-amber-200">Current XP</span>
            <span className="font-mono font-black text-white">
              {currentXp} / {targetXp} XP
            </span>
          </div>

          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-stone-800 p-0.5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-linear-to-r from-amber-400 via-orange-400 to-amber-500 shadow-md"
            />
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-400">
            <span>{progressPercent}% to {nextTier}</span>
            <span className="font-bold text-amber-300">
              {remainingXp} XP to go!
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* =========================================================
   INDIVIDUAL QUEST BADGE CARD
========================================================= */

function QuestBadgeCard({ badge }) {
  return (
    <Card
      className={`group relative overflow-hidden rounded-2xl border p-4.5 transition-all duration-300 ${
        badge.unlocked
          ? "border-amber-200/90 bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-md"
          : "border-stone-200 bg-stone-50/70 opacity-80"
      }`}
    >
      {/* Top Row: Icon & Status */}
      <div className="flex items-start justify-between">
        <div
          className={`relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border text-2xl shadow-xs ring-1 transition-all duration-300 ${
            badge.unlocked
              ? `${badge.iconBg} group-hover:scale-105 group-hover:shadow-sm`
              : `${badge.lockedBg || "border-dashed border-stone-300 bg-stone-100 text-stone-400"} ring-stone-200/50`
          }`}
        >
          <span
            className={`select-none transition-transform duration-200 ${
              badge.unlocked ? "drop-shadow-xs" : "grayscale-35 opacity-75"
            }`}
          >
            {badge.emoji}
          </span>
        </div>

        <div className="text-right">
          <Badge
            variant="outline"
            className={`text-[9px] font-black ${
              badge.unlocked
                ? "border-amber-300 bg-amber-50 text-amber-800"
                : "border-stone-200 bg-white text-stone-400"
            }`}
          >
            {badge.level}
          </Badge>
          <span className="mt-1 block font-mono text-[10px] font-black text-orange-600">
            {badge.xp}
          </span>
        </div>
      </div>

      {/* Title & Description */}
      <div className="mt-3.5">
        <div className="flex items-center gap-1.5">
          <h4 className="text-sm font-black text-slate-900">{badge.title}</h4>
          {badge.unlocked ? (
            <CheckCircle2 size={13} className="shrink-0 text-emerald-500" />
          ) : (
            <Lock size={12} className="shrink-0 text-stone-400" />
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {badge.desc}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="mt-4 border-t border-stone-100 pt-3">
        {badge.unlocked ? (
          <div className="flex items-center justify-between text-[11px] font-bold text-emerald-600">
            <span>Unlocked & Verified</span>
            <span>100%</span>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span>{badge.currentCount}</span>
              <span className="font-bold">{badge.progress}</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-orange-500"
                style={{ width: badge.progress }}
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

/* =========================================================
   MAIN FOODIE BADGES QUEST COMPONENT
========================================================= */

export default function FoodieBadgesQuest({ quests = null }) {
  const {
    badges,
    currentXp,
    targetXp,
    progressPercent,
    remainingXp,
    tierTitle,
    levelTitle,
    nextTier,
  } = useFoodieBadges(quests);

  return (
    <div className="space-y-6">
      {/* Tier Progress Card */}
      <QuestTierProgressCard
        tierTitle={tierTitle}
        levelTitle={levelTitle}
        currentXp={currentXp}
        targetXp={targetXp}
        progressPercent={progressPercent}
        remainingXp={remainingXp}
        nextTier={nextTier}
      />

      {/* Badges Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((badge) => (
          <QuestBadgeCard key={badge.id} badge={badge} />
        ))}
      </div>
    </div>
  );
}
