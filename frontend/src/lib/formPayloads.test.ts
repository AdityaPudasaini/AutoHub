import { describe, expect, it } from "vitest";
import { toCategoryUpdatePayload, toProductPayload } from "./formPayloads";

const cleared = {
  name: "  Brake pads ",
  description: "  ",
  price: 40,
  image: "",
  category: "",
  isAvailable: true,
};

describe("toProductPayload", () => {
  it("sends cleared description, image and category as blanks when editing", () => {
    expect(toProductPayload(cleared, true)).toEqual({
      name: "Brake pads",
      description: "",
      price: 40,
      image: "",
      category: "",
      isAvailable: true,
    });
  });

  it("leaves blank optional fields out when creating", () => {
    const payload = toProductPayload(cleared, false);
    expect(payload.description).toBeUndefined();
    expect(payload.image).toBeUndefined();
    expect(payload.category).toBeUndefined();
  });

  it("sends a cleared price as null when editing and leaves it out when creating", () => {
    const form = { ...cleared, price: undefined };
    expect(toProductPayload(form, true).price).toBeNull();
    expect(toProductPayload(form, false).price).toBeUndefined();
  });

  it("keeps a price of zero", () => {
    expect(toProductPayload({ ...cleared, price: 0 }, true).price).toBe(0);
  });

  it("trims text that is filled in", () => {
    expect(
      toProductPayload({ ...cleared, description: " Front set ", category: " Parts " }, true),
    ).toMatchObject({ description: "Front set", category: "Parts" });
  });
});

describe("toCategoryUpdatePayload", () => {
  it("sends a cleared icon as a blank", () => {
    expect(toCategoryUpdatePayload({ label: "Cars", icon: "" })).toEqual({
      label: "Cars",
      icon: "",
    });
  });
});
