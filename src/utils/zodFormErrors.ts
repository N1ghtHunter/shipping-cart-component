import type { FieldPath, UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import type { ShipmentFormData } from "./validation";

/** Map Zod issues onto React Hook Form fields (including superRefine paths). */
export function applyZodErrors(
  form: UseFormReturn<ShipmentFormData>,
  error: z.ZodError,
  fields?: readonly FieldPath<ShipmentFormData>[],
) {
  if (fields) {
    fields.forEach((name) => form.clearErrors(name));
  }

  error.issues.forEach((issue) => {
    const name = issue.path[0];
    if (typeof name === "string") {
      form.setError(name as FieldPath<ShipmentFormData>, {
        type: issue.code,
        message: issue.message,
      });
    }
  });
}
