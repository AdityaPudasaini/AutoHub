import { describe, expect, it } from "vitest";
import { accountSchema } from "@/lib/validation/account";

describe("accountSchema", () => {
  it("trims the name and phone", () => {
    const result = accountSchema.safeParse({ ownerName: "  Sujata Karki ", phone: " +977 9812345678 " });
    expect(result.success && result.data).toEqual({ ownerName: "Sujata Karki", phone: "+977 9812345678" });
  });

  it("rejects a name that is only spaces", () => {
    expect(accountSchema.safeParse({ ownerName: "     ", phone: "" }).success).toBe(false);
  });

  it("allows an empty phone", () => {
    expect(accountSchema.safeParse({ ownerName: "Sujata", phone: "   " }).success).toBe(true);
  });
});
