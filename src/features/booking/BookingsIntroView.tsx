import { ArrowUpRight, Calendar, Handshake, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface BookingsIntroViewProps {
  hoursConfigured: boolean;
  aiAgentConfigured: boolean;
  onSetupHours: () => void;
  onOpenAiSetup: () => void;
}

export function BookingsIntroView({
  hoursConfigured,
  aiAgentConfigured,
  onSetupHours,
  onOpenAiSetup,
}: BookingsIntroViewProps) {
  const completedCount = (hoursConfigured ? 1 : 0) + (aiAgentConfigured ? 1 : 0);

  return (
    <div className="mx-auto max-w-[1140px] px-4 py-8 sm:px-8">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-[#18171D]">Bookings</h1>
        <p className="mt-1 text-[14.5px] text-[#686570]">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </div>

      {/* Dark Promo Hero Card matching C0 (alt) (1094 × 404 px) */}
      <section className="relative mt-6 overflow-hidden rounded-[20px] bg-[#18171D] px-7 py-10 text-white sm:px-12 sm:py-12">
        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-white/60 uppercase">
              BOOKINGS · 1:1 CALLS
            </p>
            <h2 className="mt-3 max-w-[460px] text-[30px] leading-[1.14] font-bold tracking-tight sm:text-[38px]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-4 max-w-[460px] text-[14.5px] leading-relaxed text-white/75">
              Fans book paid video or voice calls with you. Brands book calls to talk collabs.
              You set the hours and prices — and approve every request.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onSetupHours}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-semibold text-[#18171D] transition-transform hover:scale-[1.01]"
              >
                <span>Set up bookings</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-[12px] text-white/55">
                Takes about 3 minutes. Nothing goes live until you share your link.
              </p>
            </div>
          </div>

          {/* Right Decorative Concentric Circles + Floating Call Request Card */}
          <div className="relative flex min-h-[240px] items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[220px] w-[220px] rounded-full border border-white/10"
            />

            <div className="relative w-full max-w-[300px] rotate-[3deg] rounded-[16px] bg-white p-4 text-[#18171D] shadow-2xl">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F0EC] text-[12px] font-semibold text-[#686570]">
                    P
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#18171D]">Priya Sharma</p>
                    <p className="text-[11.5px] text-[#686570]">
                      Video · 30 min · Thu 4:00 PM
                    </p>
                  </div>
                </div>
                <span className="text-[13.5px] font-bold text-[#18171D]">₹1,500</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <span className="rounded-[8px] border border-[#E2E0E6] py-1.5 text-center text-[12px] font-medium text-[#18171D]">
                  Decline
                </span>
                <span className="rounded-[8px] bg-[#18171D] py-1.5 text-center text-[12px] font-medium text-white">
                  Accept
                </span>
              </div>
            </div>

            <div className="absolute right-4 bottom-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#18171D] shadow-lg sm:right-8">
              <Handshake className="h-3.5 w-3.5 text-[#686570]" aria-hidden="true" />
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </div>
      </section>

      {/* GET STARTED 2-Step Checklist Card */}
      <section className="mt-6 overflow-hidden rounded-[16px] border border-[#E2E0E6] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E0E6] px-6 py-4">
          <p className="text-[11.5px] font-semibold tracking-[0.08em] text-[#686570] uppercase">
            GET STARTED · 2 STEPS · 2ND OPTIONAL
          </p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span
                className={`h-1 w-6 rounded-full ${
                  hoursConfigured ? 'bg-[#18171D]' : 'bg-[#E2E0E6]'
                }`}
              />
              <span
                className={`h-1 w-6 rounded-full ${
                  aiAgentConfigured ? 'bg-[#18171D]' : 'bg-[#E2E0E6]'
                }`}
              />
            </div>
            <span className="text-[12px] font-medium text-[#686570]">
              {completedCount} of 2 done
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#E2E0E6] md:grid-cols-2 md:divide-x md:divide-y-0">
          {/* Step 1 */}
          <div className="p-6">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#F1F0EC] text-[12px] font-semibold text-[#686570]">
              1
            </span>
            <h3 className="mt-4 text-[16px] font-semibold text-[#18171D]">
              Set your hours &amp; prices
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#686570]">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <Button
              type="button"
              variant="neutral"
              size="md"
              onClick={onSetupHours}
              className="mt-5"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Set hours &amp; prices</span>
            </Button>
          </div>

          {/* Step 2 — AI Brand-Call Agent */}
          <div className="p-6">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#F1F0EC] text-[12px] font-semibold text-[#686570]">
              2
            </span>
            <div className="mt-4 flex items-center gap-2">
              <h3 className="text-[16px] font-semibold text-[#18171D]">
                Let AI take brand calls
              </h3>
              <span className="rounded-full bg-[#F1F0EC] px-2.5 py-0.5 text-[11px] font-medium text-[#686570]">
                Optional
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#686570]">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a
              summary.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onOpenAiSetup}
              className="mt-5"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{aiAgentConfigured ? 'Manage AI agent' : 'Configure AI agent'}</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
