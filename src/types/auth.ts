export type AuthStep =
  | 'entry-email'
  | 'entry-phone'
  | 'password-login'
  | 'recovery-request'
  | 'recovery-sent'
  | 'password-signup'
  | 'otp-verify'
  | 'profile-complete'
  | 'photo-crop'
  | 'photo-upload-failed';

export type MicrositeThemeColor = 'purple' | 'charcoal' | 'orange' | 'red';
export type MicrositeFontFamily = 'Geist' | 'Figtree' | 'DM Sans' | 'Urbanist';

export interface CreatorProfile {
  id: string;
  email?: string;
  phone?: string;
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl: string;
  themeColor: MicrositeThemeColor;
  fontFamily: MicrositeFontFamily;
  websiteCompleted: boolean;
  bookingsSetupCompleted: boolean;
}
