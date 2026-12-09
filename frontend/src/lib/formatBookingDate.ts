// formatBookingDate.ts — a booking date is stored as midnight UTC of the day the customer picked,
// so it is shown in UTC. In the visitor's own time zone it would read a day early west of UTC.
export function formatBookingDate(value: string, withWeekday = false) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    ...(withWeekday ? { weekday: "short" as const } : {}),
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
