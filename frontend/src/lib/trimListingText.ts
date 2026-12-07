// trimListingText.ts — the listing form validates trimmed text but hands over what was typed,
// so the spaces are removed here, just before a listing is sent to the API.
import type { CreateListingInput } from "@/types";

// An optional field holding only spaces counts as left empty.
const optional = (value: string | undefined) => value?.trim() || undefined;

export function trimListingText(input: CreateListingInput): CreateListingInput {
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
