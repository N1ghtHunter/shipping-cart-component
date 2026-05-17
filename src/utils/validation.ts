import { z } from "zod";
import { VALID_COUNTRY_CODES } from "../constants/countries";

const countryCode = z
  .string()
  .min(2, "Please select a country")
  .refine((v) => (VALID_COUNTRY_CODES as readonly string[]).includes(v), {
    message: "Please select a supported country",
  });

const dimensionField = z
  .number()
  .min(0, "Cannot be negative")
  .max(300, "Dimension cannot exceed 300 cm");

function refineDimensionsTogether(
  data: { length: number; width: number; height: number },
  ctx: z.RefinementCtx,
) {
  const dims = [data.length, data.width, data.height];
  const anySet = dims.some((d) => d > 0);
  const allSet = dims.every((d) => d > 0);
  if (anySet && !allSet) {
    ctx.addIssue({
      code: "custom",
      message: "Provide length, width, and height together, or leave all blank",
      path: ["length"],
    });
  }
}

export const originSchema = z.object({
  originCountry: countryCode,
  originCity: z.string().min(1, "City is required"),
  originPostal: z.string().optional(),
  originStreet: z.string().optional(),
});

export const destinationSchema = z.object({
  destCountry: countryCode,
  destCity: z.string().min(1, "City is required"),
  destPostal: z.string().optional(),
  destName: z.string().min(1, "Recipient name is required"),
});

/** Field-level rules only — used by the form resolver while typing. */
export const packageBaseSchema = z.object({
  weight: z
    .number()
    .min(0.01, "Weight must be greater than zero")
    .max(500, "Weight cannot exceed 500 kg"),
  length: dimensionField,
  width: dimensionField,
  height: dimensionField,
  declaredValue: z
    .number()
    .min(0, "Declared value cannot be negative")
    .max(1_000_000, "Declared value is too high"),
});

/** Step 3 / submit — includes cross-field dimension rule. */
export const packageSchema = packageBaseSchema.superRefine(
  refineDimensionsTogether,
);

/** Resolver schema: no cross-field dimension rule (avoids stale errors while typing). */
export const fullSchema = originSchema
  .extend(destinationSchema.shape)
  .extend(packageBaseSchema.shape);

/** Final shipment validation (quotes API, search). */
export const shipmentSchema = fullSchema.superRefine((data, ctx) => {
  refineDimensionsTogether(data, ctx);
});

export type ShipmentFormData = z.infer<typeof fullSchema>;

export const FORM_STEPS = [
  {
    schema: originSchema,
    fields: [
      "originCountry",
      "originCity",
      "originPostal",
      "originStreet",
    ] as const,
  },
  {
    schema: destinationSchema,
    fields: ["destCountry", "destCity", "destPostal", "destName"] as const,
  },
  {
    schema: packageSchema,
    fields: ["weight", "length", "width", "height", "declaredValue"] as const,
  },
] as const;

export const STEP_COUNT = FORM_STEPS.length;
