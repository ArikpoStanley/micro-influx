import { z } from "zod";

const passwordSchema = z
  .string()
  .min(1, "Password is required.")
  .min(8, "Password must be at least 8 characters.")
  .regex(/(?=.*[a-z])/, "Password must contain at least one lowercase letter.")
  .regex(/(?=.*[A-Z])/, "Password must contain at least one uppercase letter.")
  .regex(/(?=.*\d)/, "Password must contain at least one digit.")
  .regex(
    /(?=.*[@$!%*?&\-+_()/\\])/,
    "Password must contain at least one special character."
  );

export const signUpSchema = z
  .object({
    firstName: z.string().min(1, "First Name is required."),
    lastName: z.string().min(1, "Last Name is required."),
    companyName: z.string().optional(),
    company: z.boolean().optional(),
    email: z
      .string()
      .min(1, "Email is required.")
      .email("Invalid email format."),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm Password is required."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  })
  .refine((data) => data.companyName || !data.company, {
    path: ["companyName"],
    message: "Company Name is required",
  });

export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    confirmNewPassword: z.string().min(1, "Confirm New Password is required."),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ["confirmNewPassword"],
    message: "Passwords do not match.",
  });
