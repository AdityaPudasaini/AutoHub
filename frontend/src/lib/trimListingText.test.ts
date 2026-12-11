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

const optionalKeys = ["description", "whatsapp", "email", "website", "facebook", "instagram", "tiktok", "linkedin"] as const;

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
    for (const key of optionalKeys) {
      expect(sent).not.toHaveProperty(key);
    }
  });

  describe("when updating", () => {
    it("sends a cleared optional field as an empty string, so the old value is removed", () => {
      const sent = JSON.parse(
        JSON.stringify(
          trimListingText({ ...listing, website: "", facebook: "   ", description: "" }, true),
        ),
      );
      expect(sent.website).toBe("");
      expect(sent.facebook).toBe("");
      expect(sent.description).toBe("");
    });

    it("still leaves out a field that was never filled in", () => {
      const sent = JSON.parse(JSON.stringify(trimListingText(listing, true)));
      for (const key of optionalKeys) {
        expect(sent).not.toHaveProperty(key);
      }
    });

    it("trims filled-in fields", () => {
      const result = trimListingText({ ...listing, website: " https://example.com " }, true);
      expect(result.name).toBe("Everest Motors");
      expect(result.website).toBe("https://example.com");
    });
  });
});
