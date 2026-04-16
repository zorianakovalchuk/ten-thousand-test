export function formatUpdatedAgo(iso: string): string {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return "Updated recently";
  const diffMs = Date.now() - t;
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 1) return "Updated just now";
  if (mins < 60) {
    return `Updated about ${mins} minute${mins === 1 ? "" : "s"} ago`;
  }
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) {
    return `Updated about ${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  }
  const days = Math.floor(hrs / 24);
  if (days < 7) {
    return `Updated about ${days} day${days === 1 ? "" : "s"} ago`;
  }
  const weeks = Math.floor(days / 7);
  if (weeks < 5) {
    return `Updated about ${weeks} week${weeks === 1 ? "" : "s"} ago`;
  }
  const months = Math.floor(days / 30);
  if (months < 12) {
    return `Updated about ${months} month${months === 1 ? "" : "s"} ago`;
  }
  const years = Math.floor(days / 365);
  return `Updated about ${years} year${years === 1 ? "" : "s"} ago`;
}
