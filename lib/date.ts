
export function daysSinceEpoch(date = new Date()) {
  return Math.floor(date.getTime() / 86400000);
}
