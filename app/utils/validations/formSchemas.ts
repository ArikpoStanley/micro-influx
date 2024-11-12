import { z } from "zod";

export const signUpSchema = z
  .object({
    firstName: z.string().min(1, "First Name is required."),
    lastName: z.string().min(1, "Last Name is required."),
    companyName: z.string().optional(),
    email: z
      .string()
      .min(1, "Email is required.")
      .email("Invalid email format."),
    password: z
      .string()
      .min(1, "Password is required.")
      .min(8, "Password must be at least 8 characters.")
      .regex(
        /(?=.*[a-z])/,
        "Password must contain at least one lowercase letter."
      )
      .regex(
        /(?=.*[A-Z])/,
        "Password must contain at least one uppercase letter."
      )
      .regex(/(?=.*\d)/, "Password must contain at least one digit.")
      .regex(
        /(?=.*[@$!%*?&\-+_()/\\])/,
        "Password must contain at least one special character."
      ),
    confirmPassword: z.string().min(1, "Confirm Password is required."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, "New Password is required.")
      .min(8, "Password must be at least 8 characters.")
      .regex(
        /(?=.*[a-z])/,
        "Password must contain at least one lowercase letter."
      )
      .regex(
        /(?=.*[A-Z])/,
        "Password must contain at least one uppercase letter."
      )
      .regex(/(?=.*\d)/, "Password must contain at least one digit.")
      .regex(
        /(?=.*[@$!%*?&\-+_()/\\])/,
        "Password must contain at least one special character."
      ),
    confirmNewPassword: z.string().min(1, "Confirm New Password is required."),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ["confirmNewPassword"],
    message: "Passwords do not match.",
  });
