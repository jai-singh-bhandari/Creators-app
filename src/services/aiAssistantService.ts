import { z } from 'zod';
import type { AiAgentConfig, AiBrandCallSummary } from '@/types/ai';

// Schema validating AI-extracted brand qualification payloads (Step 3 Phase D requirement)
export const aiBrandCallSummarySchema = z.object({
  id: z.string(),
  brandName: z.string().min(1),
  contactName: z.string().min(1),
  callDateLabel: z.string().min(1),
  durationMinutes: z.number().positive(),
  proposedBudgetInr: z.string().min(1),
  timeline: z.string().min(1),
  summary: z.string().min(10),
  status: z.enum(['Qualified', 'Needs Review', 'Declined (Barter)']),
});

export const DEFAULT_AI_AGENT_CONFIG: AiAgentConfig = {
  enabled: true,
  voiceStyle: 'Creator Clone (Aanya)',
  qualifyBudget: true,
  qualifyTimeline: true,
  allowOnUnavailableDays: true, // C5: "If your AI agent is on, it still takes brand calls."
  neverTakeBarter: true, // C5: "AI never takes a barter call, even if your AI agent is on."
};

// Matches Main.png AI banner: "Your AI agent spoke with 2 brands — Zomato and Lenskart"
export const INITIAL_AI_BRAND_SUMMARIES: AiBrandCallSummary[] = [
  {
    id: 'ai-zomato',
    brandName: 'Zomato',
    contactName: 'Rhea Kapoor · Brand Partnerships',
    callDateLabel: 'Today · 1:15 PM',
    durationMinutes: 6,
    proposedBudgetInr: '₹45,000',
    timeline: 'Oct 24 – Nov 5 (2 Reels + 3 Stories)',
    summary:
      'Zomato wants a festive healthy-eating integration. AI agent confirmed paid-only collaboration (no barter), captured ₹45,000 starting budget, and scheduled follow-up review.',
    status: 'Qualified',
  },
  {
    id: 'ai-lenskart',
    brandName: 'Lenskart',
    contactName: 'Arjun Nair · Influencer Marketing',
    callDateLabel: 'Yesterday · 5:40 PM',
    durationMinutes: 5,
    proposedBudgetInr: '₹32,000',
    timeline: 'Nov 1 – Nov 14 (1 Reel + Studio Shoot)',
    summary:
      'Lenskart Hustlr autumn campaign. AI agent qualified campaign deliverables, confirmed studio availability window, and flagged usage-rights clause for your approval.',
    status: 'Needs Review',
  },
];

function delay(ms = 320): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Mock AI Assistant Service (separated from UI so a backend Gemini API proxy can replace it cleanly).
 * Never stores API keys in frontend code and never marks a booking confirmed without explicit Creator approval.
 */
export const aiAssistantService = {
  async listBrandCallSummaries(): Promise<AiBrandCallSummary[]> {
    await delay(250);
    return INITIAL_AI_BRAND_SUMMARIES.map((item) => aiBrandCallSummarySchema.parse(item));
  },

  async updateAgentConfig(config: AiAgentConfig): Promise<AiAgentConfig> {
    await delay(260);
    return {
      ...config,
      // Enforce documented invariant: AI never handles barter calls
      neverTakeBarter: true,
    };
  },

  async simulateQualificationCall(brandName: string): Promise<AiBrandCallSummary> {
    await delay(650);
    const candidate: AiBrandCallSummary = {
      id: `ai-${Date.now()}`,
      brandName: brandName.trim() || 'Nykaa',
      contactName: 'Campaign Lead · Brand Team',
      callDateLabel: 'Just now',
      durationMinutes: 4,
      proposedBudgetInr: '₹38,000',
      timeline: 'Next 3 weeks (1 Reel + Story link)',
      summary: `AI voice agent qualified ${brandName.trim() || 'Nykaa'} inbound call in your voice, verified paid budget (no barter), and prepared this summary for your approval.`,
      status: 'Qualified',
    };
    return aiBrandCallSummarySchema.parse(candidate);
  },
};
