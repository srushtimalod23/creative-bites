import { useMemo } from "react";
import {
  FOODIE_BADGES,
  FOODIE_QUEST_DEFAULTS,
} from "@/data/foodieBadgesData";

export function useFoodieBadges(questsData = null) {
  const questStats = useMemo(() => {
    const source = questsData || FOODIE_QUEST_DEFAULTS;
    const currentXp = Number(source.currentXp) || 0;
    const targetXp = Math.max(1, Number(source.targetXp) || 300);
    const progressPercent =
      source.progressPercent !== undefined
        ? Number(source.progressPercent)
        : Math.min(100, Math.round((currentXp / targetXp) * 100));
    const remainingXp =
      source.remainingXp !== undefined
        ? Number(source.remainingXp)
        : Math.max(0, targetXp - currentXp);

    return {
      currentXp,
      targetXp,
      progressPercent,
      remainingXp,
      tierTitle: source.tierTitle || FOODIE_QUEST_DEFAULTS.tierTitle,
      levelTitle: source.levelTitle || FOODIE_QUEST_DEFAULTS.levelTitle,
      nextTier: source.nextTier || FOODIE_QUEST_DEFAULTS.nextTier,
    };
  }, [questsData]);

  return {
    badges: Array.isArray(questsData?.badges) ? questsData.badges : FOODIE_BADGES,
    ...questStats,
  };
}
