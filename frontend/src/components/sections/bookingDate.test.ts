import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatDate, isUpcoming } from "@/components/sections/BookingCard";
import { formatBookingDate } from "@/lib/formatBookingDate";
import type { MyBooking } from "@/types";

// A booking date is stored as midnight UTC of the day the customer picked.
const booking = (date: string) => ({ date }) as MyBooking;

describe("booking dates west of UTC", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubEnv("TZ", "America/New_York");
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("shows the day that was booked", () => {
    expect(formatDate("2026-12-20T00:00:00.000Z")).toBe("Sun, Dec 20, 2026");
    expect(formatBookingDate("2026-12-20T00:00:00.000Z")).toBe("Dec 20, 2026");
  });

  it("counts a booking for today as upcoming", () => {
    vi.setSystemTime("2026-12-08T02:00:00Z"); // 21:00 on 7 December in New York
    expect(isUpcoming(booking("2026-12-07T00:00:00.000Z"))).toBe(true);
    expect(isUpcoming(booking("2026-12-06T00:00:00.000Z"))).toBe(false);
  });
});
