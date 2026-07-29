export const calculateDayProgress = () => {
  const now = new Date();
  const totalMinutesInDay = 24 * 60;
  const currentMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const passedMinutes = Math.floor(currentMinutes);
  const remainingMinutes = totalMinutesInDay - passedMinutes;
  const percentage = Number(((passedMinutes / totalMinutesInDay) * 100).toFixed(1));

  return {
    passedHoursFormatted: `${Math.floor(passedMinutes / 60)}h ${passedMinutes % 60}m`,
    remainingHoursFormatted: `${Math.floor(remainingMinutes / 60)}h ${remainingMinutes % 60}m`,
    percentage,
  };
};

export const calculateProductivityScore = (completedCount: number, totalCount: number): number => {
  if (totalCount === 0) return 75;
  return Math.round((completedCount / totalCount) * 40 + 60);
};