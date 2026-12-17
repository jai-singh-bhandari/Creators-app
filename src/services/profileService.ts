import type { CreatorProfile } from '@/types/auth';

const TAKEN_USERNAMES = new Set(['maya', 'taken', 'admin', 'creators']);

function delay(ms = 260): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const profileService = {
  async checkUsernameAvailability(
    username: string,
    firstName: string,
    lastName: string
  ): Promise<{ available: boolean; suggestions: string[] }> {
    await delay(220);
    const normalized = username.trim().toLowerCase();
    if (TAKEN_USERNAMES.has(normalized)) {
      const f = (firstName.trim() || 'aanya').toLowerCase().replace(/[^a-z0-9]/g, '');
      const l = (lastName.trim() || 'kapoor').toLowerCase().replace(/[^a-z0-9]/g, '');
      return {
        available: false,
        suggestions: [`${f}.${l}`, `${f}_k`, `its${f}`],
      };
    }
    return { available: true, suggestions: [] };
  },

  async uploadCroppedAvatar(dataUrl: string): Promise<{ ok: true; url: string }> {
    await delay(280);
    return { ok: true, url: dataUrl };
  },

  async saveProfile(profile: CreatorProfile): Promise<CreatorProfile> {
    await delay(240);
    return profile;
  },
};
