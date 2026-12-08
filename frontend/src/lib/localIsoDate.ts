// localIsoDate.ts — a date as YYYY-MM-DD on the visitor's own calendar.
// toISOString() gives the UTC date, which is a different day for part of every day.
export function localIsoDate(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
