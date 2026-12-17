export interface AiBrandCallSummary {
  id: string;
  brandName: string;
  contactName: string;
  callDateLabel: string;
  durationMinutes: number;
  proposedBudgetInr: string;
  timeline: string;
  summary: string;
  status: 'Qualified' | 'Needs Review' | 'Declined (Barter)';
}

export interface AiAgentConfig {
  enabled: boolean;
  voiceStyle: 'Creator Clone (Aanya)' | 'Warm Professional' | 'Crisp Concise';
  qualifyBudget: boolean;
  qualifyTimeline: boolean;
  allowOnUnavailableDays: boolean;
  neverTakeBarter: boolean;
}
