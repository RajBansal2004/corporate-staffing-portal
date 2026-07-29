import { z } from "zod";

export const contactSchema = z.object({

  name: z
    .string()
    .min(2, "Name is required"),

  designation: z.string().optional(),

  department: z.string().optional(),

  email: z
    .string()
    .email("Invalid email")
    .optional()
    .or(z.literal("")),

  mobile: z
    .string()
    .min(10, "Mobile required"),

  whatsapp: z.string().optional(),

  isPrimary: z.boolean().default(false),

});