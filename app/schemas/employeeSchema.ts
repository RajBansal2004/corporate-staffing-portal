import { z } from "zod";

export const employeeSchema = z
  .object({
    // Required
    employeeCode: z.string().min(1, "Employee Code is required"),

    firstName: z.string().min(2, "First Name is required"),

    lastName: z.string().min(2, "Last Name is required"),

    email: z.string().email("Invalid Email"),

    mobile: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Invalid Mobile Number"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string(),

    // Optional
    gender: z.string().optional(),

    dob: z.string().optional(),

    bloodGroup: z.string().optional(),

    maritalStatus: z.string().optional(),

    alternateMobile: z.string().optional(),

    emergencyContact: z.string().optional(),

    currentAddress: z.string().optional(),

    permanentAddress: z.string().optional(),

    city: z.string().optional(),

    state: z.string().optional(),

    pinCode: z.string().optional(),

    employeeType: z.string().optional(),

    branch: z.string().optional(),

    department: z.string().optional(),

    designation: z.string().optional(),

    reportingManager: z.string().optional(),

    joiningDate: z.string().optional(),

    probation: z.string().optional(),

    shift: z.string().optional(),

    workLocation: z.string().optional(),

    status: z.string().optional(),

    basicSalary: z.coerce.number().optional(),

    grossSalary: z.coerce.number().optional(),

    paymentMode: z.string().optional(),

    pfNumber: z.string().optional(),

    esicNumber: z.string().optional(),

    uanNumber: z.string().optional(),

    bankName: z.string().optional(),

    accountHolder: z.string().optional(),

    accountNumber: z.string().optional(),

    ifsc: z.string().optional(),

    bankBranch: z.string().optional(),

    salaryCycle: z.string().optional(),

    username: z.string().optional(),

    loginEmail: z
      .string()
      .email("Invalid Login Email")
      .optional()
      .or(z.literal("")),

    role: z.string().optional(),
  })
  .refine(
    (data) =>
      data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );

export type EmployeeFormValues = z.infer<typeof employeeSchema>;