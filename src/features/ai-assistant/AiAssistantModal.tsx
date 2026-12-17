import React, { useState } from 'react';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';
import { DashboardModalShell } from '@/components/layout/DashboardModalShell';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { InlineErrorMessage } from '@/components/shared/InlineErrorMessage';
import { aiAssistantService } from '@/services/aiAssistantService';
import { useAppState } from '@/hooks/useAppState';
import type { AiAgentConfig } from '@/types/ai';

interface AiAssistantModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: 'summaries' | 'settings';
}

export function AiAssistantModal({
  open,
  onClose,
  initialTab = 'summaries',
}: AiAssistantModalProps) {
  const { aiConfig, setAiConfig, aiSummaries, setAiSummaries } = useAppState();
  const [tab, setTab] = useState<'summaries' | 'settings'>(initialTab);
  const [brandInput, setBrandInput] = useState('');
  const [simulating, setSimulating] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [error, setError] = useState('');

  const handleSimulateBrandCall = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSimulating(true);
    try {
      const summary = await aiAssistantService.simulateQualificationCall(brandInput);
      setAiSummaries((prev) => [summary, ...prev]);
      setBrandInput('');
    } catch {
      setError('Unable to generate AI brand summary right now. Please try again.');
    } finally {
      setSimulating(false);
    }
  };

  const handleUpdateConfig = async (next: AiAgentConfig) => {
    setSavingConfig(true);
    try {
      const saved = await aiAssistantService.updateAgentConfig(next);
      setAiConfig(saved);
    } finally {
      setSavingConfig(false);
    }
  };

  return (
    <DashboardModalShell
      open={open}
      onClose={onClose}
      title="AI Brand-Call Agent"
      subtitle="Your AI agent talks in your voice, qualifies budget & timeline, and sends summaries for your approval."
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E2E0E6] pb-3">
        <button
          type="button"
          onClick={() => setTab('summaries')}
          className={`rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
            tab === 'summaries'
              ? 'bg-[#18171D] text-white'
              : 'text-[#686570] hover:bg-[#F5F6F9]'
          }`}
        >
          Brand Summaries ({aiSummaries.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('settings')}
          className={`rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
            tab === 'settings'
              ? 'bg-[#18171D] text-white'
              : 'text-[#686570] hover:bg-[#F5F6F9]'
          }`}
        >
          Agent Rules &amp; Voice
        </button>
      </div>

      {tab === 'summaries' ? (
        <div className="mt-4 space-y-4">
          {/* Mock AI Call Simulator (clearly labeled mock AI service) */}
          <form onSubmit={handleSimulateBrandCall} className="flex gap-2">
            <input
              type="text"
              placeholder="Test AI call with brand (e.g. Nykaa)..."
              value={brandInput}
              onChange={(e) => setBrandInput(e.target.value)}
              className="h-10 flex-1 rounded-[10px] border border-[#E2E0E6] px-3 text-[13.5px] text-[#18171D] placeholder:text-[#919199] focus:border-[#18171D] focus:outline-none"
            />
            <Button type="submit" variant="neutral" size="md" isLoading={simulating}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulate</span>
            </Button>
          </form>

          <InlineErrorMessage message={error} />

          <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
            {aiSummaries.map((item) => (
              <div
                key={item.id}
                className="rounded-[12px] border border-[#E2E0E6] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[14.5px] font-semibold text-[#18171D]">
                      {item.brandName}
                    </p>
                    <p className="text-[12px] text-[#686570]">
                      {item.contactName} · {item.callDateLabel} ({item.durationMinutes} min)
                    </p>
                  </div>
                  <span className="rounded-full bg-[#EAFAF0] px-2.5 py-0.5 text-[11.5px] font-medium text-[#2E9260]">
                    {item.status}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2 text-[12px]">
                  <span className="rounded-[6px] bg-[#F1F0EC] px-2 py-1 font-medium text-[#18171D]">
                    Budget: {item.proposedBudgetInr}
                  </span>
                  <span className="rounded-[6px] bg-[#F1F0EC] px-2 py-1 font-medium text-[#18171D]">
                    Timeline: {item.timeline}
                  </span>
                </div>

                <p className="mt-2.5 text-[13px] leading-snug text-[#353241]">
                  {item.summary}
                </p>
                <p className="mt-2 text-[11.5px] font-medium text-[#686570]">
                  Status: Pending your manual confirmation (not auto-booked).
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between rounded-[12px] border border-[#E2E0E6] p-3.5">
            <div>
              <p className="text-[14px] font-semibold text-[#18171D]">
                Enable AI Brand-Call Agent
              </p>
              <p className="text-[12.5px] text-[#686570]">
                Answers inbound brand discovery calls in your voice.
              </p>
            </div>
            <Checkbox
              checked={aiConfig.enabled}
              disabled={savingConfig}
              ariaLabel="Enable AI Brand-Call Agent"
              onChange={(checked) =>
                handleUpdateConfig({ ...aiConfig, enabled: checked })
              }
            />
          </div>

          <div className="space-y-2.5 rounded-[12px] bg-[#F5F6F9] p-4 text-[13px]">
            <p className="flex items-center gap-2 font-semibold text-[#18171D]">
              <ShieldCheck className="h-4 w-4 text-[#1A9E58]" aria-hidden="true" />
              <span>Active AI Guardrails (from Availability Rules)</span>
            </p>
            <label className="flex cursor-pointer items-center justify-between">
              <span className="text-[#353241]">
                Take brand calls on Creator-marked Unavailable days
              </span>
              <Checkbox
                checked={aiConfig.allowOnUnavailableDays}
                disabled={savingConfig}
                ariaLabel="Allow AI on unavailable days"
                onChange={(checked) =>
                  handleUpdateConfig({ ...aiConfig, allowOnUnavailableDays: checked })
                }
              />
            </label>
            <div className="flex items-center justify-between text-[#686570]">
              <span>Never take Barter collaboration calls</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#18171D]">
                <Check className="h-3.5 w-3.5 text-[#1A9E58]" /> Locked On
              </span>
            </div>
          </div>
        </div>
      )}
    </DashboardModalShell>
  );
}
