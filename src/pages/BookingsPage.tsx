import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Link2,
  MoreHorizontal,
  Phone,
  Radio,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';
import { CreatorAppShell } from '@/components/layout/CreatorAppShell';
import { Button } from '@/components/ui/Button';
import { ToastNotification } from '@/components/shared/ToastNotification';
import { DashboardModalShell } from '@/components/layout/DashboardModalShell';
import { BookingsIntroView } from '@/features/booking/BookingsIntroView';
import { RequestDetailDrawer } from '@/features/booking/RequestDetailDrawer';
import { DeclineRequestModal } from '@/features/booking/DeclineRequestModal';
import { CallLobbyModal } from '@/features/booking/CallLobbyModal';
import { AiAssistantModal } from '@/features/ai-assistant/AiAssistantModal';
import { useAppState } from '@/hooks/useAppState';
import { bookingsService } from '@/services/bookingsService';
import { cn } from '@/utils/cn';
import type { CallRequest, DeclineRequestPayload, UpcomingCall } from '@/types/booking';

export function BookingsPage() {
  const navigate = useNavigate();
  const {
    profile,
    setProfile,
    requests,
    setRequests,
    upcomingCalls,
    setUpcomingCalls,
    aiConfig,
    aiSummaries,
    resetDemoSession,
  } = useAppState();

  const [audienceFilter, setAudienceFilter] = useState<'All' | 'Brands' | 'Fans'>('Fans');
  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(null);
  const [decliningRequest, setDecliningRequest] = useState<CallRequest | null>(null);
  const [acceptingId, setAcceptingId] = useState<string | null>(null);
  const [undoToast, setUndoToast] = useState<{
    message: string;
    restorableRequest?: CallRequest;
  } | null>(null);

  const [openMoreCallId, setOpenMoreCallId] = useState<string | null>(null);
  const [bulkCancelOpen, setBulkCancelOpen] = useState(false);
  const [lobbyCall, setLobbyCall] = useState<UpcomingCall | null>(null);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiModalTab, setAiModalTab] = useState<'summaries' | 'settings'>('summaries');
  const [brandCallModalOpen, setBrandCallModalOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showPastCalls, setShowPastCalls] = useState(false);

  const visibleRequests = useMemo(() => {
    if (audienceFilter === 'All') return requests;
    return requests.filter((r) => r.audience === audienceFilter);
  }, [requests, audienceFilter]);

  const nextCall = upcomingCalls[0] ?? null;

  const handleAcceptRequest = async (req: CallRequest) => {
    setAcceptingId(req.id);
    try {
      await bookingsService.acceptRequest(req.id);
      setRequests((prev) => prev.filter((r) => r.id !== req.id));
      const newCall: UpcomingCall = {
        id: `call-${Date.now()}`,
        audience: req.audience,
        callerName: req.requesterName,
        initials: req.initials,
        dayTag: 'THU',
        dayNum: '8',
        dateIso: '2026-10-08',
        dateDisplay: req.dateLabel,
        startTimeLabel: req.timeRangeLabel.split('–')[0].trim(),
        timeRangeLabel: req.timeRangeLabel,
        callType: req.callType,
        durationMinutes: req.durationMinutes,
        priceInr: req.priceInr,
        minutesUntilStart: 240,
        opensAtLabel: '3:50 PM',
      };
      setUpcomingCalls((prev) => [...prev, newCall]);
      setSelectedRequest(null);
      setUndoToast({ message: `Accepted ${req.requesterName}'s booking` });
      window.setTimeout(() => setUndoToast(null), 4000);
    } finally {
      setAcceptingId(null);
    }
  };

  const handleConfirmDecline = async (payload: DeclineRequestPayload) => {
    const target = requests.find((r) => r.id === payload.requestId);
    const { refundedInr } = await bookingsService.declineRequest(payload);
    setRequests((prev) => prev.filter((r) => r.id !== payload.requestId));
    setDecliningRequest(null);
    setSelectedRequest(null);

    if (target) {
      const firstName = target.requesterName.split(' ')[0];
      setUndoToast({
        message: `Request declined · ${firstName} is refunded ₹${refundedInr.toLocaleString('en-IN')}`,
        restorableRequest: target,
      });
    }
  };

  const handleUndoDecline = () => {
    if (undoToast?.restorableRequest) {
      const restored = undoToast.restorableRequest;
      setRequests((prev) => [restored, ...prev]);
    }
    setUndoToast(null);
  };

  // Cycles next call timing state across Main (135m) -> C48 (8m) -> C50 (-2m live)
  const cycleNextCallState = () => {
    if (!nextCall) return;
    const nextMins =
      nextCall.minutesUntilStart > 10
        ? 8
        : nextCall.minutesUntilStart > 0
        ? -2
        : 135;
    setUpcomingCalls((prev) =>
      prev.map((c, idx) => (idx === 0 ? { ...c, minutesUntilStart: nextMins } : c))
    );
  };

  const handleCopyBookingLink = async () => {
    try {
      await navigator.clipboard?.writeText(
        `https://creator.link/${profile.username || 'aisha'}`
      );
    } catch {
      // Clipboard ignored in restricted contexts
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 1800);
  };

  if (!profile.bookingsSetupCompleted) {
    return (
      <CreatorAppShell profile={profile} onSignOut={resetDemoSession}>
        <BookingsIntroView
          hoursConfigured={false}
          aiAgentConfigured={aiConfig.enabled}
          onSetupHours={() => navigate('/dashboard/bookings/availability')}
          onOpenAiSetup={() => {
            setAiModalTab('settings');
            setAiModalOpen(true);
          }}
        />
        <div className="mx-auto max-w-[1140px] px-4 pb-8 sm:px-8">
          <button
            type="button"
            onClick={() =>
              setProfile((prev) => ({ ...prev, bookingsSetupCompleted: true }))
            }
            className="text-[13px] font-medium text-[#686570] underline underline-offset-2 hover:text-[#18171D]"
          >
            Preview active Bookings dashboard (Main)
          </button>
        </div>
        <AiAssistantModal
          open={aiModalOpen}
          onClose={() => setAiModalOpen(false)}
          initialTab={aiModalTab}
        />
      </CreatorAppShell>
    );
  }

  return (
    <CreatorAppShell profile={profile} onSignOut={resetDemoSession}>
      <div className="mx-auto max-w-[1180px] px-4 py-7 pb-20 sm:px-8">
        {/* Top Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[#18171D]">
              Bookings
            </h1>
            <p className="mt-1 text-[14px] text-[#686570]">
              Manage 1:1 call requests from fans and brands, and your upcoming calls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => navigate('/dashboard/bookings/availability')}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Manage availability &amp; Pricing</span>
            </Button>
            <Button
              type="button"
              variant="neutral"
              size="md"
              onClick={() => setBrandCallModalOpen(true)}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Schedule a brand call</span>
            </Button>
          </div>
        </div>

        {/* 4 KPI Cards (from Main / C32 / C48 / C50) */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total live streams', value: '1,000', delta: '+12 from last week' },
            { label: 'Total video calls', value: '1,000', delta: '+12 from last week' },
            { label: 'Total audio calls', value: '1,000', delta: '+12 from last week' },
            { label: 'Total bookings', value: '1,000', delta: '+12 from last week' },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-[14px] border border-[#E2E0E6] bg-white p-3.5"
            >
              <div className="rounded-[10px] bg-[#F5F6F9] p-3">
                <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#686570]">
                  <Radio className="h-3.5 w-3.5 text-[#592EFF]" aria-hidden="true" />
                  <span>{kpi.label}</span>
                </p>
                <p className="mt-1.5 text-[22px] font-bold tracking-tight text-[#18171D]">
                  {kpi.value}
                </p>
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 px-1 text-[12.5px] text-[#686570]">
                <TrendingUp className="h-3.5 w-3.5 text-[#1A9E58]" aria-hidden="true" />
                <span className="font-semibold text-[#1A9E58]">
                  {kpi.delta.split(' ')[0]}
                </span>
                <span>{kpi.delta.split(' ').slice(1).join(' ')}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="my-6 border-t border-[#F0EEEB]" />

        {/* Audience Filter + Past Calls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-[12px] bg-[#F1F0EC] p-1">
            {(['Brands', 'Fans', 'All'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setAudienceFilter(tab)}
                className={cn(
                  'rounded-[9px] px-4 py-1.5 text-[13.5px] font-semibold transition-colors',
                  audienceFilter === tab
                    ? 'bg-[#18171D] text-white'
                    : 'text-[#686570] hover:text-[#18171D]'
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowPastCalls((p) => !p)}
            className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#18171D] hover:underline"
          >
            <span>{showPastCalls ? 'Hide past calls' : 'Past calls'}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Two-Column Operations Grid */}
        <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_340px]">
          {/* Left Column: NEEDS YOUR RESPONSE + UPCOMING */}
          <div className="space-y-6">
            {/* NEEDS YOUR RESPONSE */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-[11.5px] font-semibold tracking-[0.06em] text-[#686570] uppercase">
                    NEEDS YOUR RESPONSE
                  </h2>
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F1F0EC] px-1.5 text-[11.5px] font-semibold text-[#18171D]">
                    {visibleRequests.length}
                  </span>
                </div>
                <p className="text-[12px] text-[#919199]">
                  Unanswered requests expire after 48h, or 2h before the call
                </p>
              </div>

              {visibleRequests.length === 0 ? (
                <div className="mt-3 rounded-[16px] border border-[#E2E0E6] bg-[#FAFAFA] p-6 text-center text-[13.5px] text-[#686570]">
                  No pending {audienceFilter === 'All' ? '' : audienceFilter.toLowerCase()}{' '}
                  call requests right now.
                </div>
              ) : (
                <div className="mt-3 space-y-3.5">
                  {visibleRequests.map((req) => {
                    const CallIcon = req.callType === 'Video' ? Video : Phone;
                    return (
                      <article
                        key={req.id}
                        className="rounded-[16px] border border-[#E2E0E6] bg-white p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F0EC] text-[14px] font-semibold text-[#353241]">
                              {req.initials}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-[15.5px] font-semibold text-[#18171D]">
                                  {req.requesterName}
                                </h3>
                                <span className="inline-flex items-center gap-1 text-[12.5px] text-[#686570]">
                                  <CallIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                  {req.callType} · {req.durationMinutes} min
                                </span>
                              </div>
                              <p className="text-[13px] text-[#686570]">
                                {req.handle} · {req.historyLabel}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-[16px] font-bold text-[#18171D]">
                              ₹{req.priceInr.toLocaleString('en-IN')}
                            </p>
                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#FFF4E5] px-2.5 py-0.5 text-[11.5px] font-medium text-[#B06810]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              Respond in {req.respondByHours}h
                            </span>
                          </div>
                        </div>

                        <p className="mt-3.5 flex items-center gap-1.5 text-[13.5px] font-medium text-[#18171D]">
                          <Calendar className="h-4 w-4 text-[#686570]" aria-hidden="true" />
                          <span>
                            {req.dateLabel} · {req.timeRangeLabel}
                          </span>
                        </p>

                        {req.competingRequestsCount > 0 && (
                          <p className="mt-2 inline-flex items-center gap-1.5 rounded-[8px] bg-[#F5F6F9] px-2.5 py-1 text-[12px] text-[#353241]">
                            <Clock className="h-3.5 w-3.5 text-[#686570]" aria-hidden="true" />
                            <span>
                              {req.competingRequestsCount} other request for this time · the
                              first one you accept gets the slot
                            </span>
                          </p>
                        )}

                        <p className="mt-2.5 text-[13.5px] text-[#686570]">
                          &ldquo;{req.message}&rdquo;
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedRequest(req)}
                            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#18171D] hover:underline"
                          >
                            <span>View details</span>
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>

                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              variant="secondary"
                              size="sm"
                              onClick={() => setDecliningRequest(req)}
                            >
                              Decline
                            </Button>
                            <Button
                              type="button"
                              variant="neutral"
                              size="sm"
                              isLoading={acceptingId === req.id}
                              onClick={() => handleAcceptRequest(req)}
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Accept</span>
                            </Button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* UPCOMING */}
            <section>
              <div className="flex items-center gap-2">
                <h2 className="text-[11.5px] font-semibold tracking-[0.06em] text-[#686570] uppercase">
                  UPCOMING
                </h2>
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F1F0EC] px-1.5 text-[11.5px] font-semibold text-[#18171D]">
                  {upcomingCalls.length}
                </span>
              </div>

              {upcomingCalls.length === 0 ? (
                <div className="mt-3 rounded-[16px] border border-[#E2E0E6] bg-[#FAFAFA] p-6 text-center text-[13.5px] text-[#686570]">
                  No upcoming calls scheduled.
                </div>
              ) : (
                <div className="mt-3 divide-y divide-[#F0EEEB] rounded-[16px] border border-[#E2E0E6] bg-white">
                  {upcomingCalls.map((call, idx) => {
                    const CallIcon = call.callType === 'Video' ? Video : Phone;
                    const isFirst = idx === 0;
                    const isLive = call.minutesUntilStart <= 0;
                    const isJoinOpen =
                      call.minutesUntilStart > 0 && call.minutesUntilStart <= 10;

                    return (
                      <div
                        key={call.id}
                        className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={cn(
                              'flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[10px] leading-tight',
                              isFirst
                                ? 'bg-[#18171D] text-white'
                                : 'bg-[#F5F6F9] text-[#18171D]'
                            )}
                          >
                            <span
                              className={cn(
                                'text-[9.5px] font-semibold uppercase',
                                isFirst ? 'text-white/75' : 'text-[#686570]'
                              )}
                            >
                              {call.dayTag}
                            </span>
                            <span className="text-[16px] font-bold">{call.dayNum}</span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F0EC] text-[12px] font-semibold text-[#353241]">
                              {call.initials}
                            </span>
                            <div>
                              <p className="text-[14px] font-semibold text-[#18171D]">
                                {call.callerName}
                              </p>
                              <p className="flex items-center gap-1.5 text-[12.5px] text-[#686570]">
                                <CallIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {call.timeRangeLabel} · {call.callType} ·{' '}
                                  {call.durationMinutes} min · ₹
                                  {call.priceInr.toLocaleString('en-IN')}
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          {isLive ? (
                            <>
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE8E8] px-2.5 py-1 text-[12px] font-semibold text-[#D94848]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#D94848]" />
                                Live
                              </span>
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() => setLobbyCall(call)}
                              >
                                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Join now</span>
                              </Button>
                            </>
                          ) : isJoinOpen ? (
                            <>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#EAFAF0] px-2.5 py-1 text-[12px] font-medium text-[#2E9260]">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                Starts in {call.minutesUntilStart} min
                              </span>
                              <Button
                                type="button"
                                variant="neutral"
                                size="sm"
                                onClick={() => setLobbyCall(call)}
                              >
                                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Join</span>
                              </Button>
                            </>
                          ) : isFirst ? (
                            <span className="inline-flex items-center gap-1 text-[12.5px] text-[#686570]">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              Starts in 2h 15m
                            </span>
                          ) : (
                            <Button
                              type="button"
                              variant="secondary"
                              size="sm"
                              onClick={() => setLobbyCall(call)}
                            >
                              Details
                            </Button>
                          )}

                          <div className="relative">
                            <button
                              type="button"
                              aria-label={`More actions for ${call.callerName}`}
                              onClick={() =>
                                setOpenMoreCallId((prev) =>
                                  prev === call.id ? null : call.id
                                )
                              }
                              className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#686570] hover:bg-[#F5F6F9] hover:text-[#18171D]"
                            >
                              <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                            </button>

                            {openMoreCallId === call.id && (
                              <div className="absolute right-0 top-full z-30 mt-1 w-44 rounded-[12px] border border-[#E2E0E6] bg-white p-1.5 shadow-figma-popover">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMoreCallId(null);
                                    setLobbyCall(call);
                                  }}
                                  className="w-full rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[#18171D] hover:bg-[#F5F6F9]"
                                >
                                  Open call details
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMoreCallId(null);
                                    setUpcomingCalls((prev) =>
                                      prev.filter((u) => u.id !== call.id)
                                    );
                                    setUndoToast({
                                      message: `Cancelled call with ${call.callerName}`,
                                    });
                                  }}
                                  className="w-full rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[#D94848] hover:bg-[#FBE8E8]/50"
                                >
                                  Cancel call
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* C49 Cancel All Upcoming Calls */}
              {upcomingCalls.length > 0 && (
                <div className="mt-5 flex justify-center">
                  <Button
                    type="button"
                    variant="destructive"
                    size="md"
                    onClick={() => setBulkCancelOpen(true)}
                  >
                    Cancel all upcoming calls
                  </Button>
                </div>
              )}

              {showPastCalls && (
                <div className="mt-5 rounded-[14px] border border-[#E2E0E6] bg-[#FAFAFA] p-4 text-[13px] text-[#686570]">
                  Completed past calls will appear here after your upcoming sessions finish.
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Summary Mini KPIs, Next Call Widget, AI Banner, Booking Link */}
          <div className="space-y-4">
            {/* C32 Mini KPI Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[14px] border border-[#E2E0E6] bg-white p-3.5">
                <p className="text-[12px] text-[#686570]">Needs your response</p>
                <p className="mt-1 text-[22px] font-bold text-[#18171D]">
                  {String(requests.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-[11.5px] text-[#686570]">
                  {requests.filter((r) => r.audience === 'Fans').length} from fans ·{' '}
                  {requests.filter((r) => r.audience === 'Brands').length} from brands
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E2E0E6] bg-white p-3.5">
                <p className="text-[12px] text-[#686570]">Upcoming this week</p>
                <p className="mt-1 text-[22px] font-bold text-[#18171D]">
                  {String(upcomingCalls.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-[11.5px] text-[#686570]">
                  Next: {nextCall ? `${nextCall.dateDisplay}, ${nextCall.startTimeLabel}` : 'None'}
                </p>
              </div>
            </div>

            <div className="rounded-[14px] border border-[#E2E0E6] bg-white p-4">
              <p className="text-[12px] text-[#686570]">Earned from calls · Oct</p>
              <p className="mt-1 text-[24px] font-bold text-[#18171D]">₹24,300</p>
              <p className="mt-0.5 text-[12px] text-[#686570]">+18% vs September</p>
            </div>

            {/* Next Call Countdown Widget (Main / C48 / C50) */}
            {nextCall && (
              <div className="rounded-[16px] bg-[#18171D] p-5 text-white">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={cycleNextCallState}
                    title="Click to preview Waiting (Main) / Lobby Open (C48) / Live Now (C50)"
                    className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/25"
                  >
                    {nextCall.minutesUntilStart <= 0 ? 'Live now' : 'Next call'}
                  </button>
                  <span className="text-[12.5px] text-white/75">
                    {nextCall.minutesUntilStart <= 0
                      ? 'Started 2 min ago'
                      : nextCall.minutesUntilStart <= 10
                      ? `in ${nextCall.minutesUntilStart} min`
                      : 'in 2h 15m'}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-[14px] font-semibold">
                    {nextCall.initials}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold">{nextCall.callerName}</p>
                    <p className="text-[12.5px] text-white/70">
                      {nextCall.dateDisplay} · {nextCall.startTimeLabel} · {nextCall.callType}{' '}
                      · {nextCall.durationMinutes} min
                    </p>
                  </div>
                </div>

                {nextCall.minutesUntilStart <= 0 ? (
                  <Button
                    type="button"
                    variant="destructive"
                    size="md"
                    onClick={() => setLobbyCall(nextCall)}
                    className="mt-4 w-full"
                  >
                    Join now
                  </Button>
                ) : nextCall.minutesUntilStart <= 10 ? (
                  <button
                    type="button"
                    onClick={() => setLobbyCall(nextCall)}
                    className="mt-4 h-10 w-full rounded-[10px] bg-white text-[13.5px] font-semibold text-[#18171D] hover:bg-white/90"
                  >
                    Join call
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-4 h-10 w-full cursor-not-allowed rounded-[10px] bg-white/15 text-[13.5px] font-medium text-white/75"
                  >
                    Opens at {nextCall.opensAtLabel}
                  </button>
                )}

                <p className="mt-2.5 text-[11.5px] text-white/55">
                  {nextCall.minutesUntilStart <= 0
                    ? `${nextCall.callerName.split(' ')[0]} is waiting for you.`
                    : nextCall.minutesUntilStart <= 10
                    ? `Check your camera and mic in the lobby before ${
                        nextCall.callerName.split(' ')[0]
                      } joins.`
                    : 'You can join 10 minutes before the call.'}
                </p>
              </div>
            )}

            {/* AI Agent Brand Summary Banner */}
            <button
              type="button"
              onClick={() => {
                setAiModalTab('summaries');
                setAiModalOpen(true);
              }}
              className="flex w-full items-center justify-between gap-3 rounded-[14px] border border-[#E2E0E6] bg-white p-4 text-left transition-colors hover:border-[#18171D]/40"
            >
              <div className="flex items-start gap-2.5">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#592EFF]"
                  aria-hidden="true"
                />
                <span className="text-[13px] font-medium leading-snug text-[#18171D]">
                  Your AI agent spoke with {aiSummaries.length} brands —{' '}
                  {aiSummaries
                    .slice(0, 2)
                    .map((s) => s.brandName)
                    .join(' and ')}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-0.5 text-[13px] font-semibold text-[#18171D]">
                <span>View all</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            {/* Your Booking Link Card (from C36 background) */}
            <div className="rounded-[16px] border border-[#E2E0E6] bg-white p-5">
              <h3 className="text-[15px] font-semibold text-[#18171D]">Your booking link</h3>
              <p className="mt-1 text-[12.5px] leading-snug text-[#686570]">
                One link for everyone — bio, stories, emails, media kit. Fans and brands book
                from the same hours and tell us who they are when booking.
              </p>

              <div className="mt-3.5 flex items-center justify-between rounded-[10px] bg-[#F5F6F9] px-3 py-2">
                <span className="flex items-center gap-2 text-[13px] font-medium text-[#18171D]">
                  <Link2 className="h-3.5 w-3.5 text-[#686570]" aria-hidden="true" />
                  <span>creator.link/{profile.username || 'aisha'}</span>
                </span>
                <Button type="button" variant="secondary" size="xs" onClick={handleCopyBookingLink}>
                  {linkCopied ? 'Copied' : 'Copy'}
                </Button>
              </div>

              <button
                type="button"
                onClick={() => navigate('/onboarding/website')}
                className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#18171D] hover:underline"
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview booking page</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* C23 Request Detail Drawer */}
      <RequestDetailDrawer
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onDecline={(req) => setDecliningRequest(req)}
        onAccept={handleAcceptRequest}
        acceptLoading={Boolean(selectedRequest && acceptingId === selectedRequest.id)}
      />

      {/* C36 Decline Fan Modal */}
      <DeclineRequestModal
        request={decliningRequest}
        onClose={() => setDecliningRequest(null)}
        onConfirm={handleConfirmDecline}
      />

      {/* Call Lobby Modal */}
      <CallLobbyModal call={lobbyCall} onClose={() => setLobbyCall(null)} />

      {/* AI Brand-Call Modal */}
      <AiAssistantModal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        initialTab={aiModalTab}
      />

      {/* C49 Bulk Cancel Confirmation Modal */}
      <DashboardModalShell
        open={bulkCancelOpen}
        onClose={() => setBulkCancelOpen(false)}
        title="Cancel all upcoming calls?"
        subtitle={`All ${upcomingCalls.length} callers will be notified and automatically refunded.`}
      >
        <div className="flex justify-end gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setBulkCancelOpen(false)}
          >
            Keep calls
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="md"
            onClick={() => {
              setUpcomingCalls([]);
              setBulkCancelOpen(false);
              setUndoToast({ message: 'All upcoming calls cancelled and refunded' });
            }}
          >
            Confirm cancel all
          </Button>
        </div>
      </DashboardModalShell>

      {/* Schedule Brand Call Quick Modal */}
      <DashboardModalShell
        open={brandCallModalOpen}
        onClose={() => setBrandCallModalOpen(false)}
        title="Schedule a brand call"
        subtitle="Share your booking link or let your AI brand agent qualify incoming brand enquiries."
      >
        <div className="space-y-4">
          <p className="text-[13.5px] text-[#686570]">
            Your AI agent is currently{' '}
            <strong className="text-[#18171D]">
              {aiConfig.enabled ? 'Enabled' : 'Paused'}
            </strong>
            . Brand calls follow your weekly hours and continue even on Unavailable days (no
            barter calls).
          </p>
          <div className="flex justify-end gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => {
                setBrandCallModalOpen(false);
                setAiModalTab('settings');
                setAiModalOpen(true);
              }}
            >
              Configure AI agent
            </Button>
            <Button
              type="button"
              variant="neutral"
              size="md"
              onClick={() => {
                handleCopyBookingLink();
                setBrandCallModalOpen(false);
              }}
            >
              Copy brand booking link
            </Button>
          </div>
        </div>
      </DashboardModalShell>

      {/* C32 Refund Success Toast */}
      {undoToast && (
        <ToastNotification
          message={undoToast.message}
          actionLabel={undoToast.restorableRequest ? 'Undo' : undefined}
          onAction={undoToast.restorableRequest ? handleUndoDecline : undefined}
        />
      )}
    </CreatorAppShell>
  );
}
