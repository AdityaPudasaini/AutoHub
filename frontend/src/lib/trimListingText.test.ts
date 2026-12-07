import { describe, expect, it } from "vitest";
import { trimListingText } from "@/lib/trimListingText";
import type { CreateListingInput } from "@/types";

const listing: CreateListingInput = {
  name: "  Everest Motors  ",
  category: "auto-garage",
  address: "  Shop 2, Pulchowk ",
  phone: " +977 9800000000 ",
  services: ["Brake Service"],
  openingHours: [],
  amenities: [],
  paymentMethods: [],
};

describe("trimListingText", () => {
  it("removes the spaces around required fields", () => {
    expect(trimListingText(listing)).toMatchObject({
      name: "Everest Motors",
      address: "Shop 2, Pulchowk",
      phone: "+977 9800000000",
    });
  });

  it("trims filled-in optional fields", () => {
    const result = trimListingText({
      ...listing,
      description: "  Brakes and engines.  ",
      website: " https://example.com ",
    });
    expect(result.description).toBe("Brakes and engines.");
    expect(result.website).toBe("https://example.com");
  });

  it("leaves out optional fields that hold only spaces", () => {
    const blank = "   ";
    const sent = JSON.parse(
      JSON.stringify(
        trimListingText({
          ...listing,
          description: blank,
          whatsapp: blank,
          email: blank,
          website: blank,
          facebook: blank,
          instagram: blank,
          tiktok: blank,
          linkedin: blank,
        }),
      ),
    );
    for (const key of ["description", "whatsapp", "email", "website", "facebook", "instagram", "tiktok", "linkedin"]) {
      expect(sent).not.toHaveProperty(key);
    }
  });
});
