const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
});

const dateFormat = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** "Today at 3:17 PM", "Yesterday at 9:05 AM", or "Nov 28, 2026 at 6:40 PM". */
export function formatTimestamp(timestamp: string) {
  const date = new Date(timestamp);
  const ms_per_day = 24 * 60 * 60 * 1000;
  const days_diff = Math.round(
    (startOfDay(new Date()) - startOfDay(date)) / ms_per_day
  );
  const time = timeFormat.format(date);

  if (days_diff === 0) return `Today at ${time}`;
  if (days_diff === 1) return `Yesterday at ${time}`;
  return `${dateFormat.format(date)} at ${time}`;
}
