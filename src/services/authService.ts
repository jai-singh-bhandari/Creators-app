// Mock authentication service — isolated for easy replacement with real backend endpoints

const EXISTING_EMAILS = new Set(['aanya@example.com', 'karina@creators.app', 'existing@example.com']);

function delay(ms = 320): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authService = {
  async checkEmailExists(email: string): Promise<{ exists: boolean }> {
    await delay(260);
    const normalized = email.trim().toLowerCase();
    return {
      exists: EXISTING_EMAILS.has(normalized) || normalized.includes('existing'),
    };
  },

  async loginWithPassword(
    email: string,
    password: string
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    await delay(340);
    if (password === 'wrong' || password === 'wrongpass' || password === 'incorrect') {
      return { ok: false, error: 'Incorrect password. Try again or reset it.' };
    }
    if (!email.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    return { ok: true };
  },

  async createAccountWithPassword(
    email: string,
    _password: string
  ): Promise<{ ok: true; email: string }> {
    await delay(340);
    EXISTING_EMAILS.add(email.trim().toLowerCase());
    return { ok: true, email };
  },

  async sendPasswordResetLink(_email: string): Promise<{ ok: true }> {
    await delay(300);
    return { ok: true };
  },

  async sendPhoneOtp(_phone: string): Promise<{ ok: true }> {
    await delay(300);
    return { ok: true };
  },

  async verifyPhoneOtp(
    _phone: string,
    code: string
  ): Promise<{ ok: true; isNewUser: boolean } | { ok: false; error: string }> {
    await delay(320);
    if (code === '000000' || code === '999999') {
      return { ok: false, error: "That code didn't match. Try again." };
    }
    return { ok: true, isNewUser: true };
  },

  async signInWithOAuth(
    provider: 'google' | 'apple'
  ): Promise<{ ok: true; email: string }> {
    await delay(350);
    return {
      ok: true,
      email: provider === 'google' ? 'aanya.kapoor@gmail.com' : 'aanya@icloud.com',
    };
  },
};
