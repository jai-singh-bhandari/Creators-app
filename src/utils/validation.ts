import { z } from 'zod';

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Please enter a valid email address.')
  .email('Please enter a valid email address.');

export const phoneSchema = z
  .string()
  .trim()
  .refine((val) => {
    const digits = val.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }, 'Please enter a valid mobile number.');

export const loginPasswordSchema = z
  .string()
  .min(1, 'Please enter your password.');

export const signupPasswordSchema = z
  .string()
  .min(8, 'Password must be 8+ characters and include a letter, a number, and a symbol.')
  .regex(/[A-Za-z]/, 'Password must be 8+ characters and include a letter, a number, and a symbol.')
  .regex(/[0-9]/, 'Password must be 8+ characters and include a letter, a number, and a symbol.')
  .regex(
    /[^A-Za-z0-9]/,
    'Password must be 8+ characters and include a letter, a number, and a symbol.'
  );

export const otpSchema = z
  .string()
  .regex(/^\d{6}$/, 'Please enter the 6-digit verification code.');

export const profileSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  username: z
    .string()
    .trim()
    .min(2, 'Username must be at least 2 characters.')
    .max(30, 'Username must be 30 characters or less.')
    .regex(/^[a-z0-9._]+$/, 'Use lowercase letters, numbers, dots, or underscores.'),
});

export const declineRequestSchema = z.object({
  reason: z.string().min(1, 'Please select a reason.'),
  note: z.string().max(300, 'Message cannot exceed 300 characters.'),
  sendBookingLink: z.boolean(),
});

export function isStrongSignupPassword(password: string): boolean {
  return signupPasswordSchema.safeParse(password).success;
}
