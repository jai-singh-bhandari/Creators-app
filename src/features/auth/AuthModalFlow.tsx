import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Plus, Smartphone, User } from 'lucide-react';
import { BlurredLandingBackdrop } from '@/components/layout/BlurredLandingBackdrop';
import { AuthModalShell } from '@/components/layout/AuthModalShell';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { EmailSummaryChip } from '@/components/shared/EmailSummaryChip';
import { InlineErrorMessage } from '@/components/shared/InlineErrorMessage';
import { AppleLogo, GoogleLogo } from '@/assets/BrandIcons';
import { OtpCodeInput } from '@/features/auth/OtpCodeInput';
import { CircularImageCropper } from '@/features/auth/CircularImageCropper';
import { authService } from '@/services/authService';
import { profileService } from '@/services/profileService';
import { useAppState } from '@/hooks/useAppState';
import { validateAvatarFile } from '@/utils/imageCrop';
import {
  emailSchema,
  isStrongSignupPassword,
  phoneSchema,
  profileSchema,
  signupPasswordSchema,
} from '@/utils/validation';
import type { AuthStep } from '@/types/auth';

interface AuthModalFlowProps {
  initialStep?: AuthStep;
  onDismiss?: () => void;
}

export function AuthModalFlow({
  initialStep = 'entry-email',
  onDismiss,
}: AuthModalFlowProps) {
  const navigate = useNavigate();
  const { profile, setProfile, setIsAuthenticated } = useAppState();

  const [step, setStep] = useState<AuthStep>(initialStep);
  const [loading, setLoading] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const [resendLinkNotice, setResendLinkNotice] = useState('');

  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSecondsLeft, setOtpSecondsLeft] = useState(30);

  // 3f Profile Completion states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [pendingRawImage, setPendingRawImage] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Countdown timer for 3e OTP screen
  useEffect(() => {
    if (step !== 'otp-verify' || otpSecondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setOtpSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, otpSecondsLeft]);

  // Escape dismissal only before profile completion is locked in
  useEffect(() => {
    if (!onDismiss || step === 'profile-complete' || step === 'photo-crop') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDismiss, step]);

  const backdropIntensity =
    step === 'entry-email' || step === 'entry-phone'
      ? 'light'
      : step === 'photo-crop' || step === 'photo-upload-failed'
      ? 'dark'
      : 'medium';

  const handleContinueEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setEmailError(parsed.error.issues[0]?.message ?? 'Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setLoading(true);
    try {
      const { exists } = await authService.checkEmailExists(parsed.data);
      setPassword('');
      setPasswordError('');
      setShowPassword(false);
      setStep(exists ? 'password-login' : 'password-signup');
    } finally {
      setLoading(false);
    }
  };

  const handleSendPhoneCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = phone.trim().startsWith('+') ? phone.trim() : `+91 ${phone.trim()}`;
    const parsed = phoneSchema.safeParse(formatted);
    if (!parsed.success) {
      setPhoneError(parsed.error.issues[0]?.message ?? 'Please enter a valid mobile number.');
      return;
    }
    setPhone(formatted);
    setPhoneError('');
    setLoading(true);
    try {
      await authService.sendPhoneOtp(formatted);
      setOtpCode('');
      setOtpError('');
      setOtpSecondsLeft(30);
      setStep('otp-verify');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    setLoading(true);
    try {
      const res = await authService.signInWithOAuth(provider);
      setEmail(res.email);
      setIsAuthenticated(true);
      setProfile((prev) => ({ ...prev, email: res.email }));
      setStep('profile-complete');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setPasswordError('');
    setLoading(true);
    try {
      const res = await authService.loginWithPassword(email, password);
      if (!res.ok) {
        setPasswordError(res.error);
        return;
      }
      setIsAuthenticated(true);
      setProfile((prev) => ({
        ...prev,
        email,
        websiteCompleted: true,
        bookingsSetupCompleted: true,
      }));
      navigate('/dashboard/bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleSignupPasswordChange = (val: string) => {
    setPassword(val);
    if (!val) {
      setPasswordError('');
      return;
    }
    const check = signupPasswordSchema.safeParse(val);
    if (!check.success) {
      setPasswordError(
        'Password must be 8+ characters and include a letter, a number, and a symbol.'
      );
    } else {
      setPasswordError('');
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = signupPasswordSchema.safeParse(password);
    if (!check.success) {
      setPasswordError(
        'Password must be 8+ characters and include a letter, a number, and a symbol.'
      );
      return;
    }
    setLoading(true);
    try {
      await authService.createAccountWithPassword(email, password);
      setIsAuthenticated(true);
      setProfile((prev) => ({ ...prev, email }));
      setStep('profile-complete');
    } finally {
      setLoading(false);
    }
  };

  const handleSendResetLink = async () => {
    setLoading(true);
    try {
      await authService.sendPasswordResetLink(email);
      setResendLinkNotice('');
      setStep('recovery-sent');
    } finally {
      setLoading(false);
    }
  };

  const handleResendResetLink = async () => {
    await authService.sendPasswordResetLink(email);
    setResendLinkNotice('Reset link resent.');
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length !== 6) return;
    setOtpError('');
    setLoading(true);
    try {
      const res = await authService.verifyPhoneOtp(phone, otpCode);
      if (!res.ok) {
        setOtpError(res.error);
        return;
      }
      setIsAuthenticated(true);
      setProfile((prev) => ({ ...prev, phone }));
      setStep('profile-complete');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (otpSecondsLeft > 0) return;
    await authService.sendPhoneOtp(phone);
    setOtpSecondsLeft(30);
    setOtpError('');
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const result = await validateAvatarFile(file);
    if (!result.valid || !result.dataUrl) {
      setPhotoError(result.error ?? 'This file is too large. Please use a PNG or JPG under 5MB.');
      return;
    }
    setPhotoError('');
    setPendingRawImage(result.dataUrl);
    setStep('photo-crop');
  };

  const handleSaveCroppedPhoto = async (croppedDataUrl: string) => {
    try {
      const res = await profileService.uploadCroppedAvatar(croppedDataUrl);
      setAvatarUrl(res.url);
      setPhotoError('');
      setStep('profile-complete');
    } catch {
      setStep('photo-upload-failed');
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!avatarUrl) {
      setPhotoError('A profile photo is required');
      return;
    }

    const parsed = profileSchema.safeParse({
      firstName,
      lastName,
      username: username.toLowerCase(),
    });
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      if (issue?.path[0] === 'username') {
        setUsernameError(issue.message);
      }
      return;
    }

    setLoading(true);
    try {
      const avail = await profileService.checkUsernameAvailability(
        parsed.data.username,
        parsed.data.firstName,
        parsed.data.lastName
      );
      if (!avail.available) {
        setUsernameError('This username is already taken.');
        setUsernameSuggestions(avail.suggestions);
        return;
      }

      const saved = await profileService.saveProfile({
        ...profile,
        email: email || profile.email,
        phone: phone || profile.phone,
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        username: parsed.data.username,
        avatarUrl,
      });
      setProfile(saved);
      navigate('/onboarding/website');
    } finally {
      setLoading(false);
    }
  };

  const profileFieldsFilled = Boolean(
    firstName.trim() && lastName.trim() && username.trim()
  );
  const profileBlockedByPhotoError = Boolean(photoError && !avatarUrl);

  return (
    <BlurredLandingBackdrop
      intensity={backdropIntensity}
      onBackdropClick={
        step === 'entry-email' || step === 'entry-phone' ? onDismiss : undefined
      }
    >
      {/* 3a — Sign In or Sign Up (Email) */}
      {step === 'entry-email' && (
        <AuthModalShell size="md">
          <div className="flex flex-col items-center text-center">
            <div className="bg-checkerboard h-[70px] w-[70px] rounded-full border border-[#E2E0E6]/60" />
            <h1 className="mt-5 text-[22px] font-semibold tracking-tight text-[#18171D]">
              Welcome to Creators.app
            </h1>
            <p className="mt-1.5 text-[14px] text-[#686570]">
              Please sign in or sign up below.
            </p>
          </div>

          <form onSubmit={handleContinueEmail} className="mt-7 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="auth-email"
                  className="text-[14px] font-semibold text-[#18171D]"
                >
                  Email
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setEmailError('');
                    setStep('entry-phone');
                  }}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#353241] hover:text-[#18171D]"
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Use Mobile Number</span>
                </button>
              </div>
              <Input
                id="auth-email"
                type="text"
                inputMode="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={email}
                hasError={Boolean(emailError)}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
              />
              <InlineErrorMessage message={emailError} className="mt-2" />
            </div>

            <Button
              type="submit"
              variant="neutral"
              size="modal"
              disabled={!email.trim()}
              isLoading={loading}
            >
              Continue with Email
            </Button>
          </form>

          <div className="my-7 border-t border-[#F0EEEB]" />

          <div className="space-y-3">
            <Button
              type="button"
              variant="social"
              size="social"
              disabled={loading}
              onClick={() => handleOAuth('google')}
            >
              <GoogleLogo />
              <span>Sign in with Google</span>
            </Button>
            <Button
              type="button"
              variant="social"
              size="social"
              disabled={loading}
              onClick={() => handleOAuth('apple')}
            >
              <AppleLogo />
              <span>Sign in with Apple</span>
            </Button>
          </div>
        </AuthModalShell>
      )}

      {/* 3a — Sign In or Sign Up via Phone */}
      {step === 'entry-phone' && (
        <AuthModalShell size="md">
          <div className="flex flex-col items-center text-center">
            <div className="bg-checkerboard h-[70px] w-[70px] rounded-full border border-[#E2E0E6]/60" />
            <h1 className="mt-5 text-[22px] font-semibold tracking-tight text-[#18171D]">
              Welcome to Creators.app
            </h1>
            <p className="mt-1.5 text-[14px] text-[#686570]">
              Please sign in or sign up below.
            </p>
          </div>

          <form onSubmit={handleSendPhoneCode} className="mt-7 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="auth-phone"
                  className="text-[14px] font-semibold text-[#18171D]"
                >
                  Mobile number
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setPhoneError('');
                    setStep('entry-email');
                  }}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#353241] hover:text-[#18171D]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Use Email</span>
                </button>
              </div>
              <Input
                id="auth-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 00000 00000"
                value={phone}
                hasError={Boolean(phoneError)}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError('');
                }}
              />
              <InlineErrorMessage message={phoneError} className="mt-2" />
            </div>

            <Button
              type="submit"
              variant="neutral"
              size="modal"
              disabled={!phone.trim()}
              isLoading={loading}
            >
              Send Code
            </Button>
          </form>
        </AuthModalShell>
      )}

      {/* 3b — Continue with Email (Existing Account) */}
      {step === 'password-login' && (
        <AuthModalShell size="md" onBack={() => setStep('entry-email')}>
          <EmailSummaryChip email={email} onEdit={() => setStep('entry-email')} />

          <h1 className="mt-6 text-[20px] font-semibold text-[#18171D]">
            Enter your password
          </h1>
          <p className="mt-1 text-[14px] text-[#686570]">
            Welcome back! Enter your password to continue.
          </p>

          <form onSubmit={handlePasswordLogin} className="mt-6">
            <Input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              hasError={Boolean(passwordError)}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError('');
              }}
              rightAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-[#353241] hover:text-[#18171D]"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </button>
              }
            />

            <InlineErrorMessage message={passwordError} className="mt-2" />

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setStep('recovery-request')}
                className="text-[13.5px] font-semibold text-[#18171D] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              variant="neutral"
              size="modal"
              disabled={!password}
              isLoading={loading}
              className="mt-5"
            >
              Log In
            </Button>
          </form>
        </AuthModalShell>
      )}

      {/* 3b-recovery-1 — Reset Password (Request) */}
      {step === 'recovery-request' && (
        <AuthModalShell size="md" onBack={() => setStep('password-login')}>
          <EmailSummaryChip email={email} onEdit={() => setStep('entry-email')} />

          <h1 className="mt-6 text-[20px] font-semibold text-[#18171D]">
            Reset your password
          </h1>
          <p className="mt-1 text-[14px] text-[#686570]">
            We&apos;ll send a reset link to the email above.
          </p>

          <Button
            type="button"
            variant="neutral"
            size="modal"
            isLoading={loading}
            onClick={handleSendResetLink}
            className="mt-6"
          >
            Send Reset Link
          </Button>
        </AuthModalShell>
      )}

      {/* 3b-recovery-2 — Check Your Inbox */}
      {step === 'recovery-sent' && (
        <AuthModalShell size="md" onBack={() => setStep('recovery-request')}>
          <EmailSummaryChip email={email} onEdit={() => setStep('entry-email')} />

          <h1 className="mt-6 text-[20px] font-semibold text-[#18171D]">
            Check your inbox
          </h1>
          <p className="mt-1 text-[14px] text-[#686570]">
            We&apos;ve sent a password reset link to {email}.
          </p>

          <Button
            type="button"
            variant="neutral"
            size="modal"
            onClick={() => setStep('password-login')}
            className="mt-6"
          >
            Back to Log In
          </Button>

          <p className="mt-4 text-[13px] text-[#686570]">
            Didn&apos;t get it?{' '}
            <button
              type="button"
              onClick={handleResendResetLink}
              className="font-medium text-[#18171D] hover:underline"
            >
              Resend link
            </button>
            {resendLinkNotice && (
              <span className="ml-2 font-medium text-[#1A9E58]">{resendLinkNotice}</span>
            )}
          </p>
        </AuthModalShell>
      )}

      {/* 3c — Continue with Email (New Account) */}
      {step === 'password-signup' && (
        <AuthModalShell size="md" onBack={() => setStep('entry-email')}>
          <EmailSummaryChip email={email} onEdit={() => setStep('entry-email')} />

          <h1 className="mt-6 text-[20px] font-semibold text-[#18171D]">
            Create a password
          </h1>
          <p className="mt-1 text-[14px] text-[#686570]">
            You&apos;re creating a new Creators.app account.
          </p>

          <form onSubmit={handleCreateAccount} className="mt-6">
            <Input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              hasError={Boolean(passwordError)}
              onChange={(e) => handleSignupPasswordChange(e.target.value)}
              rightAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-[#353241] hover:text-[#18171D]"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </button>
              }
            />

            {passwordError ? (
              <InlineErrorMessage message={passwordError} className="mt-2.5" />
            ) : (
              <p className="mt-2.5 text-[12.5px] text-[#686570]">
                Use 8+ characters with a mix of letters, numbers &amp; symbols.
              </p>
            )}

            <Button
              type="submit"
              variant="neutral"
              size="modal"
              disabled={!isStrongSignupPassword(password)}
              isLoading={loading}
              className="mt-6"
            >
              Create Account
            </Button>
          </form>
        </AuthModalShell>
      )}

      {/* 3e — OTP Verification */}
      {step === 'otp-verify' && (
        <AuthModalShell size="md" onBack={() => setStep('entry-phone')}>
          <h1 className="text-[20px] font-semibold text-[#18171D]">
            Enter verification code
          </h1>
          <p className="mt-1 text-[14px] text-[#686570]">
            We sent a 6-digit code to {phone}.
          </p>

          <form onSubmit={handleVerifyOtp} className="mt-7">
            <OtpCodeInput
              value={otpCode}
              onChange={(val) => {
                setOtpCode(val);
                if (otpError) setOtpError('');
              }}
              hasError={Boolean(otpError)}
            />

            <InlineErrorMessage message={otpError} className="mt-3" />

            <p className="mt-5 text-center text-[13px] text-[#686570]">
              Didn&apos;t get a code?{' '}
              {otpSecondsLeft > 0 ? (
                <span className="font-medium text-[#18171D]">
                  Resend in 00:{String(otpSecondsLeft).padStart(2, '0')}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="font-semibold text-[#18171D] underline"
                >
                  Resend code
                </button>
              )}
            </p>

            <Button
              type="submit"
              variant="neutral"
              size="modal"
              disabled={otpCode.length !== 6}
              isLoading={loading}
              className="mt-5"
            >
              Verify
            </Button>
          </form>
        </AuthModalShell>
      )}

      {/* 3f — Profile Completion (Creator) */}
      {step === 'profile-complete' && (
        <AuthModalShell size="sm">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[24px] font-semibold tracking-tight text-[#18171D]">
              Complete your profile
            </h1>
            <p className="mt-1.5 text-[14px] text-[#686570]">
              This is how fans will see you.
            </p>

            {/* Avatar Upload Control */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileSelected}
              className="hidden"
            />

            {avatarUrl ? (
              <div className="mt-5 flex flex-col items-center">
                <img
                  src={avatarUrl}
                  alt="Profile preview"
                  className="h-[78px] w-[78px] rounded-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2.5 text-[13.5px] font-medium text-[#353241] underline underline-offset-2 hover:text-[#18171D]"
                >
                  Replace Photo
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className={`relative mt-5 inline-flex h-[78px] w-[78px] items-center justify-center rounded-full bg-[#D9D9D9] transition-colors ${
                  photoError ? 'ring-2 ring-[#DB332E]' : 'hover:bg-[#cfcfd2]'
                }`}
              >
                <User className="h-8 w-8 text-[#686570]" aria-hidden="true" />
                <span className="absolute right-0 bottom-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#18171D] text-white">
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                </span>
              </button>
            )}

            <InlineErrorMessage message={photoError} centered className="mt-3" />
          </div>

          <form onSubmit={handleProfileSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-first-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#353241]"
                >
                  First Name
                </label>
                <Input
                  id="profile-first-name"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div>
                <label
                  htmlFor="profile-last-name"
                  className="mb-1.5 block text-[13px] font-medium text-[#353241]"
                >
                  Last Name
                </label>
                <Input
                  id="profile-last-name"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-username"
                className="mb-1.5 block text-[13px] font-medium text-[#353241]"
              >
                Username
              </label>
              <Input
                id="profile-username"
                placeholder="Choose a username"
                value={username}
                hasError={Boolean(usernameError)}
                onChange={(e) => {
                  setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''));
                  if (usernameError) {
                    setUsernameError('');
                    setUsernameSuggestions([]);
                  }
                }}
              />
              <InlineErrorMessage message={usernameError} className="mt-2" />

              {usernameSuggestions.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[12.5px] text-[#686570]">Try:</span>
                  {usernameSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setUsername(suggestion);
                        setUsernameError('');
                        setUsernameSuggestions([]);
                      }}
                      className="rounded-full bg-[#F4F4F7] px-2.5 py-1 text-[12.5px] font-medium text-[#18171D] hover:bg-[#E5E5E8]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <p className="text-center text-[12.5px] text-[#686570]">
              creators.app/{username.trim() || 'username'}
            </p>

            <Button
              type="submit"
              variant={
                profileBlockedByPhotoError
                  ? 'blockedMuted'
                  : avatarUrl && profileFieldsFilled
                  ? 'brand'
                  : 'neutral'
              }
              size="modal"
              disabled={!profileFieldsFilled || profileBlockedByPhotoError}
              isLoading={loading}
            >
              Continue
            </Button>
          </form>
        </AuthModalShell>
      )}

      {/* 3f — Crop Photo / Upload Failed */}
      {(step === 'photo-crop' || step === 'photo-upload-failed') && (
        <AuthModalShell size="sm">
          <CircularImageCropper
            imageSrc={pendingRawImage}
            uploadFailed={step === 'photo-upload-failed'}
            onCancel={() => setStep('profile-complete')}
            onSave={handleSaveCroppedPhoto}
            onRetry={() => setStep('photo-crop')}
          />
        </AuthModalShell>
      )}
    </BlurredLandingBackdrop>
  );
}
