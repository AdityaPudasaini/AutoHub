// trimListingText.ts — the listing form validates trimmed text but hands over what was typed,
// so the spaces are removed here, just before a listing is sent to the API.
import type { CreateListingInput } from "@/types";

// When a listing is created, an optional field holding only spaces counts as left empty, so it is
// left out. When a listing is updated, a cleared field has to be sent as "": leaving it out would
// keep the old value, and the owner could never remove a website or a social link.
export function trimListingText(input: CreateListingInput, isUpdate = false): CreateListingInput {
  const optional = (value: string | undefined) => {
    const trimmed = value?.trim();
    if (trimmed) return trimmed;
    return isUpdate && value !== undefined ? "" : undefined;
  };

  return {
    ...input,
    name: input.name.trim(),
    address: input.address.trim(),
    phone: input.phone.trim(),
    description: optional(input.description),
    whatsapp: optional(input.whatsapp),
    email: optional(input.email),
    website: optional(input.website),
    facebook: optional(input.facebook),
    instagram: optional(input.instagram),
    tiktok: optional(input.tiktok),
    linkedin: optional(input.linkedin),
  };
}
