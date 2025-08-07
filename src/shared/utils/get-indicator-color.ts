import { COLORS } from "../assets/styles/colors.ts";

export const getIndicatorColor = (lastPrayerTime?: string) => {
  if (!lastPrayerTime) return COLORS.CARD_INDICATOR_ORANGE;

  const last = new Date(lastPrayerTime).getTime();
  const now = Date.now();
  const diffMs = now - last;

  if (diffMs < 60 * 60 * 1000) {
    return COLORS.CARD_INDICATOR_BLUE;
  }
  if (diffMs < 24 * 60 * 60 * 1000) {
    return COLORS.CARD_INDICATOR_YELLOW;
  }
  return COLORS.CARD_INDICATOR_ORANGE;
};
