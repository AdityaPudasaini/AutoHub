import { afterEach, describe, expect, it, vi } from "vitest";
import { adminUpdateListing, updateListing } from "@/services/api";
import type { CreateListingInput } from "@/types";

// The API address is read when the module loads, so it has to be set before the import.
vi.hoisted(() => {
  process.env.NEXT_PUBLIC_API_URL = "http://api.test";
});

// The edit form hands a cleared field over as "". It must reach the API, or the old value stays.
const edited: CreateListingInput = {
  name: "Everest Motors",
  category: "auto-garage",
  address: "Pulchowk",
  phone: "+977 9800000000",
  website: "",
  whatsapp: "",
  services: [],
  openingHours: [],
  amenities: [],
  paymentMethods: [],
};

describe.each([
  ["updateListing", updateListing],
  ["adminUpdateListing", adminUpdateListing],
])("%s", (_name, update) => {
  afterEach(() => vi.unstubAllGlobals());

  it("sends cleared fields as empty strings", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: "1" }), { headers: { "Content-Type": "application/json" } }),
    );
    vi.stubGlobal("fetch", fetchMock);
    await update("1", edited);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ website: "", whatsapp: "" });
  });
});
