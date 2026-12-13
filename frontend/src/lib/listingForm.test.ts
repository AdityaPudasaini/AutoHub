import { describe, expect, it, vi } from "vitest";

vi.mock("@/services/api", () => ({ apiUpload: vi.fn() }));

import { toUpdatePayload } from "@/lib/listingForm";
import type { RegisterFormData } from "@/components/sections/RegisterPage";

const values = {
  businessName: "Everest Motors",
  description: "",
  category: "auto-garage",
  bannerImage: null,
  businessPhoto: null,
  galleryPhotos: [],
  localAddress: "Pulchowk",
  mapAddress: "Pulchowk",
  latitude: 27.7,
  longitude: 85.3,
  phone: "9800000000",
  whatsapp: "",
  email: "",
  website: "",
  facebook: "",
  instagram: "",
  tiktok: "",
  linkedin: "",
  services: [],
  openingHours: [],
  amenities: [],
  parkingAvailable: null,
  paymentMethods: [],
} as unknown as RegisterFormData;

// The edit form starts with the saved values, so a field the owner cleared arrives as "".
// It has to reach the API as "": leaving it out would keep the old value.
describe("toUpdatePayload", () => {
  it("keeps cleared text fields as empty strings", async () => {
    const p = await toUpdatePayload(values);
    for (const key of ["description", "whatsapp", "email", "website", "facebook", "instagram", "tiktok", "linkedin"] as const) {
      expect(p[key]).toBe("");
    }
  });

  it("keeps filled text fields", async () => {
    const p = await toUpdatePayload({ ...values, website: "https://example.com", description: "Brakes." });
    expect(p.website).toBe("https://example.com");
    expect(p.description).toBe("Brakes.");
  });
});
