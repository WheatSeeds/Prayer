export const canDoPrayer = (lastPrayerTime: string) => {
  const last = new Date(lastPrayerTime).getTime();
  return Date.now() - last >= 60 * 60 * 1000;
};
