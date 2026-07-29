import { z } from "zod";

export const createClientSchema = z.object({

  companyName: z
    .string()
    .trim()
    .min(2, "Company name is required")
    .max(100, "Maximum 100 characters"),

  companyType: z
    .string()
    .optional(),

  industry: z
    .string()
    .optional(),

  gstNumber: z
    .string()
    .optional(),

  panNumber: z
    .string()
    .optional(),

  website: z
    .string()
    .optional()
    .refine(
      (value) =>
        !value ||
        /^https?:\/\/.+/i.test(value),
      {
        message:
          "Website must start with http:// or https://",
      }
    ),

  email: z
    .string()
    .trim()
    .email("Invalid email address"),

  phone: z
    .string()
    .trim()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long"),

  alternatePhone: z
    .string()
    .optional(),

  address: z
    .string()
    .trim()
    .min(5, "Address is required"),

  city: z
    .string()
    .trim()
    .min(2, "City is required"),

  state: z
    .string()
    .trim()
    .min(2, "State is required"),

  country: z
    .string()
    .default("India"),

  pincode: z
    .string()
    .optional(),

  status: z
    .enum([
      "Active",
      "Inactive",
      "Blocked",
    ])
    .default("Active"),

});

export default createClientSchema;