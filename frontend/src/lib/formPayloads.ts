import type { BusinessProductInput, UpdateCategoryInput } from "@/types";

// On create a blank optional field is simply left out. On edit it has to be
// sent as "" — leaving the key out tells the backend "no change", so the old
// value would silently stay.
function optionalText(value: string | undefined, isEdit: boolean) {
  return value?.trim() || (isEdit ? "" : undefined);
}

export function toProductPayload(
  form: BusinessProductInput,
  isEdit: boolean,
): BusinessProductInput {
  return {
    name: form.name.trim(),
    description: optionalText(form.description, isEdit),
    // A number has no blank string, so an edit clears it with null.
    price: form.price ?? (isEdit ? null : undefined),
    image: optionalText(form.image, isEdit),
    category: optionalText(form.category, isEdit),
    isAvailable: form.isAvailable,
  };
}

export function toCategoryUpdatePayload(input: {
  label: string;
  icon: string;
}): UpdateCategoryInput {
  return { label: input.label, icon: input.icon.trim() };
}
