import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bookingSchema } from "@/lib/validation/interaction";

const booking = {
  firstName: "Sujata",
  lastName: "Karki",
  phone: "+977 9812345678",
  email: "",
  service: "oil-change",
  timeWindow: "morning",
  extra: {},
  agreed: true,
};

const accepts = (date: string) => bookingSchema.safeParse({ ...booking, date }).success;

// "Today" has to be the customer's own date, which differs from the UTC date for part of every day.
describe("booking date near midnight", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("rejects yesterday just after midnight in Nepal", () => {
    vi.stubEnv("TZ", "Asia/Kathmandu");
    vi.setSystemTime("2026-12-07T19:00:00Z"); // 00:45 on 8 December in Nepal
    expect(accepts("2026-12-07")).toBe(false);
    expect(accepts("2026-12-08")).toBe(true);
  });

  it("accepts today in the evening west of UTC", () => {
    vi.stubEnv("TZ", "America/New_York");
    vi.setSystemTime("2026-12-08T02:00:00Z"); // 21:00 on 7 December in New York
    expect(accepts("2026-12-07")).toBe(true);
    expect(accepts("2026-12-06")).toBe(false);
  });
});
