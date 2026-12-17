import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Globe,
  Plus,
  Shield,
  X,
} from 'lucide-react';
import { CreatorAppShell } from '@/components/layout/CreatorAppShell';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { FloatingBookingLinkBar } from '@/components/shared/FloatingBookingLinkBar';
import { ToastNotification } from '@/components/shared/ToastNotification';
import { CopyHoursPopover } from '@/features/booking/CopyHoursPopover';
import { AddUnavailableDaysModal } from '@/features/booking/AddUnavailableDaysModal';
import { useAppState } from '@/hooks/useAppState';
import { bookingsService, INITIAL_AVAILABILITY } from '@/services/bookingsService';
import {
  formatSlotShort,
  HALF_HOUR_OPTIONS,
  isTimeInExistingSlots,
  timeLabelToMinutes,
} from '@/utils/timeSlots';
import { cn } from '@/utils/cn';
import type { DayOfWeek } from '@/types/booking';

const TIMEZONE_OPTIONS = [
  'Asia/Kolkata (IST)',
  'America/New_York (EST)',
  'Europe/London (GMT)',
  'Asia/Singapore (SGT)',
];

export function AvailabilityPage() {
  const navigate = useNavigate();
  const {
    profile,
    availability,
    setAvailability,
    upcomingCalls,
    setProfile,
    resetDemoSession,
  } = useAppState();

  const [draft, setDraft] = useState(availability);
  const [activeTab, setActiveTab] = useState<'Availability' | 'Pricing'>('Availability');
  const [isDirty, setIsDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  // C25 inline add hours state
  const [addingForDay, setAddingForDay] = useState<DayOfWeek | null>(null);
  const [inlineStart, setInlineStart] = useState('7:00 PM');
  const [inlineEnd, setInlineEnd] = useState('9:00 PM');
  const [openStartMenu, setOpenStartMenu] = useState(false);

  // C26 / C26b copy popover state
  const [copyDay, setCopyDay] = useState<DayOfWeek | null>(null);

  // C27 add unavailable days modal
  const [unavailModalOpen, setUnavailModalOpen] = useState(false);

  // Pricing tab local state (supports "Calls: Availability & pricing" tab switch)
  const [videoPrice30, setVideoPrice30] = useState('1500');
  const [voicePrice15, setVoicePrice15] = useState('800');

  const markChanged = (updater: (prev: typeof draft) => typeof draft) => {
    setDraft((prev) => updater(prev));
    setIsDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const saved = await bookingsService.saveAvailability(draft);
      setAvailability(saved);
      setProfile((prev) => ({ ...prev, bookingsSetupCompleted: true }));
      setIsDirty(false);
      setSavedToast(true);
      window.setTimeout(() => setSavedToast(false), 2600);
    } finally {
      setSaving(false);
    }
  };

  const handleStartInlineAdd = (day: DayOfWeek) => {
    setCopyDay(null);
    setAddingForDay(day);
    setInlineStart('7:00 PM');
    setInlineEnd('9:00 PM');
    setOpenStartMenu(true);
  };

  const handleConfirmInlineSlot = (day: DayOfWeek) => {
    if (timeLabelToMinutes(inlineEnd) <= timeLabelToMinutes(inlineStart)) return;
    markChanged((prev) => ({
      ...prev,
      weeklyHours: prev.weeklyHours.map((d) =>
        d.day === day
          ? {
              ...d,
              enabled: true,
              slots: [
                ...d.slots,
                { id: `${day}-${Date.now()}`, start: inlineStart, end: inlineEnd },
              ],
            }
          : d
      ),
    }));
    setAddingForDay(null);
    setOpenStartMenu(false);
  };

  const handleRemoveSlot = (day: DayOfWeek, slotId: string) => {
    markChanged((prev) => ({
      ...prev,
      weeklyHours: prev.weeklyHours.map((d) => {
        if (d.day !== day) return d;
        const nextSlots = d.slots.filter((s) => s.id !== slotId);
        return { ...d, slots: nextSlots, enabled: nextSlots.length > 0 };
      }),
    }));
  };

  const handleApplyCopy = (sourceDay: DayOfWeek, targetDays: DayOfWeek[]) => {
    const source = draft.weeklyHours.find((d) => d.day === sourceDay);
    if (!source) return;
    markChanged((prev) => ({
      ...prev,
      weeklyHours: prev.weeklyHours.map((d) =>
        targetDays.includes(d.day)
          ? {
              ...d,
              enabled: source.enabled,
              slots: source.slots.map((s, idx) => ({
                ...s,
                id: `${d.day}-${Date.now()}-${idx}`,
              })),
            }
          : d
      ),
    }));
    setCopyDay(null);
  };

  const isRulesDefault = useMemo(
    () =>
      draft.rules.breakMinutes === INITIAL_AVAILABILITY.rules.breakMinutes &&
      draft.rules.noticeHours === INITIAL_AVAILABILITY.rules.noticeHours &&
      draft.rules.bookAheadDays === INITIAL_AVAILABILITY.rules.bookAheadDays,
    [draft.rules]
  );

  return (
    <CreatorAppShell profile={profile} onSignOut={resetDemoSession}>
      <div className="mx-auto max-w-[1140px] px-4 py-7 pb-24 sm:px-8">
        {/* Top Back Breadcrumb */}
        <button
          type="button"
          onClick={() => navigate('/dashboard/bookings')}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#686570] hover:text-[#18171D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Bookings</span>
        </button>

        {/* Page Title + Timezone & Save Availability Header */}
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[#18171D]">
              Availability
            </h1>
            <p className="mt-1 text-[14px] text-[#686570]">
              Set when people can book you, and what your calls cost.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex items-center rounded-[10px] border border-[#E2E0E6] bg-white px-3 py-2 text-[13.5px] font-medium text-[#18171D]">
              <Globe className="mr-2 h-4 w-4 text-[#686570]" aria-hidden="true" />
              <select
                aria-label="Timezone"
                value={draft.timezone}
                onChange={(e) =>
                  markChanged((prev) => ({ ...prev, timezone: e.target.value }))
                }
                className="appearance-none bg-transparent pr-5 focus:outline-none"
              >
                {TIMEZONE_OPTIONS.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 h-4 w-4 text-[#686570]"
                aria-hidden="true"
              />
            </div>

            <Button
              type="button"
              variant="neutral"
              size="md"
              disabled={!isDirty}
              isLoading={saving}
              onClick={handleSave}
            >
              Save availability
            </Button>
          </div>
        </div>

        {/* Pill Tab Switcher (surfaced in C27 background & C5 title) */}
        <div className="mt-5 inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('Availability')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[13.5px] font-medium transition-colors',
              activeTab === 'Availability'
                ? 'bg-[#18171D] text-white'
                : 'border border-[#E2E0E6] bg-white text-[#686570] hover:text-[#18171D]'
            )}
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Availability</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('Pricing')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[13.5px] font-medium transition-colors',
              activeTab === 'Pricing'
                ? 'bg-[#18171D] text-white'
                : 'border border-[#E2E0E6] bg-white text-[#686570] hover:text-[#18171D]'
            )}
          >
            <span>Pricing</span>
          </button>
        </div>

        {activeTab === 'Pricing' ? (
          <div className="mt-6 max-w-[716px] rounded-[16px] border border-[#E2E0E6] bg-white p-6">
            <h2 className="text-[18px] font-semibold text-[#18171D]">Call pricing</h2>
            <p className="mt-1 text-[13.5px] text-[#686570]">
              Set rates for 1:1 fan and brand calls. Payments are held safely until you accept.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[12px] border border-[#E2E0E6] p-4">
                <p className="text-[13px] font-medium text-[#686570]">Video call · 30 min</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="text-[16px] font-semibold text-[#18171D]">₹</span>
                  <input
                    type="number"
                    value={videoPrice30}
                    onChange={(e) => {
                      setVideoPrice30(e.target.value);
                      setIsDirty(true);
                    }}
                    className="w-full rounded-[8px] border border-[#E2E0E6] px-3 py-2 text-[15px] font-semibold text-[#18171D]"
                  />
                </div>
              </div>
              <div className="rounded-[12px] border border-[#E2E0E6] p-4">
                <p className="text-[13px] font-medium text-[#686570]">Voice call · 15 min</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="text-[16px] font-semibold text-[#18171D]">₹</span>
                  <input
                    type="number"
                    value={voicePrice15}
                    onChange={(e) => {
                      setVoicePrice15(e.target.value);
                      setIsDirty(true);
                    }}
                    className="w-full rounded-[8px] border border-[#E2E0E6] px-3 py-2 text-[15px] font-semibold text-[#18171D]"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Two-Column Availability Grid (716px + 360px, 24px gap) */
          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]">
            {/* Left Column: Weekly hours */}
            <section className="rounded-[16px] border border-[#E2E0E6] bg-white p-6">
              <h2 className="text-[17px] font-semibold text-[#18171D]">Weekly hours</h2>
              <p className="mt-1 text-[13.5px] leading-snug text-[#686570]">
                Set when you&apos;re free. Fans and brands book from these hours — you approve
                every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
              </p>

              <div className="mt-5 divide-y divide-[#F0EEEB]">
                {draft.weeklyHours.map((dayRow) => {
                  const isAddingHere = addingForDay === dayRow.day;
                  const isCopyOpen = copyDay === dayRow.day;

                  return (
                    <div
                      key={dayRow.day}
                      className="relative flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1.5">
                          <Checkbox
                            checked={dayRow.enabled}
                            ariaLabel={`Enable ${dayRow.day}`}
                            onChange={(checked) =>
                              markChanged((prev) => ({
                                ...prev,
                                weeklyHours: prev.weeklyHours.map((d) =>
                                  d.day === dayRow.day
                                    ? {
                                        ...d,
                                        enabled: checked,
                                        slots:
                                          checked && d.slots.length === 0
                                            ? [
                                                {
                                                  id: `${d.day}-${Date.now()}`,
                                                  start: '10:00 AM',
                                                  end: '5:00 PM',
                                                },
                                              ]
                                            : d.slots,
                                      }
                                    : d
                                ),
                              }))
                            }
                          />
                        </div>

                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-6">
                          <span
                            className={cn(
                              'mt-1 w-[92px] shrink-0 text-[14px] font-semibold',
                              dayRow.enabled ? 'text-[#18171D]' : 'text-[#919199]'
                            )}
                          >
                            {dayRow.day}
                          </span>

                          <div className="flex flex-col gap-2.5">
                            {!dayRow.enabled ? (
                              <span className="mt-1 text-[13.5px] text-[#919199]">
                                Unavailable
                              </span>
                            ) : (
                              <div className="flex flex-wrap items-center gap-2">
                                {dayRow.slots.map((slot) => (
                                  <span
                                    key={slot.id}
                                    className="group inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#E2E0E6] bg-white px-3 text-[13.5px] font-medium text-[#18171D]"
                                  >
                                    <span>{formatSlotShort(slot)}</span>
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveSlot(dayRow.day, slot.id)}
                                      aria-label={`Remove ${slot.start} to ${slot.end}`}
                                      className="hidden text-[#919199] hover:text-[#D94848] group-hover:inline-flex"
                                    >
                                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                  </span>
                                ))}

                                <button
                                  type="button"
                                  onClick={() => handleStartInlineAdd(dayRow.day)}
                                  aria-label={`Add hours for ${dayRow.day}`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E0E6] bg-white text-[#353241] hover:border-[#18171D]"
                                >
                                  <Plus className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            )}

                            {/* C25 Inline Add Hours Editor */}
                            {isAddingHere && (
                              <div className="relative flex flex-wrap items-center gap-2 rounded-[10px] bg-[#F5F6F9] p-1.5">
                                <div className="relative">
                                  <button
                                    type="button"
                                    onClick={() => setOpenStartMenu((prev) => !prev)}
                                    className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[#18171D] bg-white px-3 text-[13.5px] font-medium text-[#18171D]"
                                  >
                                    <span>{inlineStart}</span>
                                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>

                                  {openStartMenu && (
                                    <div className="absolute left-0 top-full z-40 mt-1.5 w-[210px] rounded-[12px] border border-[#E2E0E6] bg-white py-1.5 shadow-figma-popover">
                                      <div className="max-h-[210px] overflow-y-auto px-1.5">
                                        {HALF_HOUR_OPTIONS.slice(16, 26).map((opt) => {
                                          const inUse = isTimeInExistingSlots(
                                            opt,
                                            dayRow.slots
                                          );
                                          const isChosen = opt === inlineStart;
                                          return (
                                            <button
                                              key={opt}
                                              type="button"
                                              disabled={inUse}
                                              onClick={() => {
                                                setInlineStart(opt);
                                                setOpenStartMenu(false);
                                              }}
                                              className={cn(
                                                'flex w-full items-center justify-between rounded-[8px] px-2.5 py-2 text-left text-[13.5px]',
                                                inUse
                                                  ? 'cursor-not-allowed text-[#9A9AA1]'
                                                  : isChosen
                                                  ? 'bg-[#F1F0EC] font-semibold text-[#18171D]'
                                                  : 'text-[#18171D] hover:bg-[#F5F6F9]'
                                              )}
                                            >
                                              <span>{opt}</span>
                                              {inUse ? (
                                                <span className="text-[11.5px] text-[#9A9AA1]">
                                                  In use
                                                </span>
                                              ) : isChosen ? (
                                                <Check className="h-3.5 w-3.5" />
                                              ) : null}
                                            </button>
                                          );
                                        })}
                                      </div>
                                      <p className="mt-1 border-t border-[#F0EEEB] px-3 pt-1.5 text-[11px] text-[#919199]">
                                        Times already in your hours are greyed out.
                                      </p>
                                    </div>
                                  )}
                                </div>

                                <span className="text-[#686570]">–</span>

                                <div className="relative">
                                  <select
                                    aria-label="End time"
                                    value={inlineEnd}
                                    onChange={(e) => setInlineEnd(e.target.value)}
                                    className="h-9 rounded-[8px] border border-[#E2E0E6] bg-white px-3 text-[13.5px] font-medium text-[#18171D]"
                                  >
                                    {HALF_HOUR_OPTIONS.filter(
                                      (t) =>
                                        timeLabelToMinutes(t) >
                                        timeLabelToMinutes(inlineStart)
                                    ).map((opt) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleConfirmInlineSlot(dayRow.day)}
                                  aria-label="Confirm time slot"
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#18171D] text-white hover:bg-[#2a2833]"
                                >
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setAddingForDay(null);
                                    setOpenStartMenu(false);
                                  }}
                                  aria-label="Cancel adding time slot"
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#E2E0E6] bg-white text-[#686570] hover:text-[#18171D]"
                                >
                                  <X className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Copy Action + C26/C26b Popover */}
                      <div className="relative self-end sm:mt-1.5 sm:self-start">
                        <button
                          type="button"
                          onClick={() => {
                            setAddingForDay(null);
                            setCopyDay((prev) =>
                              prev === dayRow.day ? null : dayRow.day
                            );
                          }}
                          className={cn(
                            'text-[13px] transition-colors',
                            isCopyOpen
                              ? 'font-semibold text-[#18171D]'
                              : 'font-medium text-[#686570] hover:text-[#18171D]'
                          )}
                        >
                          Copy
                        </button>

                        {isCopyOpen && (
                          <CopyHoursPopover
                            sourceDay={dayRow}
                            allDays={draft.weeklyHours}
                            onApply={(targets) => handleApplyCopy(dayRow.day, targets)}
                            onClose={() => setCopyDay(null)}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Policy Notice Banner (#F5F6F9) */}
              <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#F5F6F9] px-4 py-3 text-[12.5px] leading-snug text-[#686570]">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#686570]" aria-hidden="true" />
                <p>
                  Changes to your hours only apply to new bookings — calls already booked
                  won&apos;t change. Every request needs your approval, and unanswered
                  requests expire after 48h or 2h before the call.
                </p>
              </div>
            </section>

            {/* Right Column: Unavailable days, Booking rules, Barter collaborations */}
            <div className="space-y-5">
              {/* Unavailable days */}
              <section className="rounded-[16px] border border-[#E2E0E6] bg-white p-5">
                <h2 className="text-[16px] font-semibold text-[#18171D]">
                  Unavailable days
                </h2>
                <p className="mt-1 text-[13px] leading-snug text-[#686570]">
                  No one can book you on these days. If your AI agent is on, it still takes
                  brand calls.
                </p>

                <div className="mt-4 space-y-2.5">
                  {draft.unavailableDays.map((block) => (
                    <div
                      key={block.id}
                      className="flex items-center justify-between rounded-[12px] bg-[#F5F6F9] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-center leading-tight">
                          <span className="block text-[10px] font-semibold text-[#686570] uppercase">
                            {block.monthLabel}
                          </span>
                          <span className="text-[14px] font-bold text-[#18171D]">
                            {block.rangeDisplay}
                          </span>
                        </div>
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#18171D]">
                            {block.note}
                          </p>
                          <p className="text-[12px] text-[#686570]">Unavailable all day</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          markChanged((prev) => ({
                            ...prev,
                            unavailableDays: prev.unavailableDays.filter(
                              (u) => u.id !== block.id
                            ),
                          }))
                        }
                        aria-label={`Remove ${block.note}`}
                        className="text-[#686570] hover:text-[#D94848]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => setUnavailModalOpen(true)}
                  className="mt-4 w-full"
                >
                  Add unavailable days
                </Button>
              </section>

              {/* Booking rules */}
              <section className="rounded-[16px] border border-[#E2E0E6] bg-white p-5">
                <h2 className="text-[16px] font-semibold text-[#18171D]">Booking rules</h2>
                <p className="mt-1 text-[13px] text-[#686570]">
                  Recommended settings — most creators keep these.
                </p>

                <div className="mt-4 space-y-3 text-[13.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#18171D]">Break between calls</span>
                    <select
                      aria-label="Break between calls"
                      value={draft.rules.breakMinutes}
                      onChange={(e) =>
                        markChanged((prev) => ({
                          ...prev,
                          rules: { ...prev.rules, breakMinutes: Number(e.target.value) },
                        }))
                      }
                      className="h-8 rounded-[8px] border border-[#E2E0E6] bg-white px-2.5 text-[13px] font-medium text-[#18171D]"
                    >
                      <option value={10}>10 min</option>
                      <option value={15}>15 min</option>
                      <option value={30}>30 min</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#18171D]">Notice before a booking</span>
                    <select
                      aria-label="Notice before a booking"
                      value={draft.rules.noticeHours}
                      onChange={(e) =>
                        markChanged((prev) => ({
                          ...prev,
                          rules: { ...prev.rules, noticeHours: Number(e.target.value) },
                        }))
                      }
                      className="h-8 rounded-[8px] border border-[#E2E0E6] bg-white px-2.5 text-[13px] font-medium text-[#18171D]"
                    >
                      <option value={12}>12 hours</option>
                      <option value={24}>24 hours</option>
                      <option value={48}>48 hours</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#18171D]">Book up to</span>
                    <select
                      aria-label="Book up to"
                      value={draft.rules.bookAheadDays}
                      onChange={(e) =>
                        markChanged((prev) => ({
                          ...prev,
                          rules: { ...prev.rules, bookAheadDays: Number(e.target.value) },
                        }))
                      }
                      className="h-8 rounded-[8px] border border-[#E2E0E6] bg-white px-2.5 text-[13px] font-medium text-[#18171D]"
                    >
                      <option value={14}>14 days ahead</option>
                      <option value={30}>30 days ahead</option>
                      <option value={60}>60 days ahead</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    markChanged((prev) => ({
                      ...prev,
                      rules: INITIAL_AVAILABILITY.rules,
                    }))
                  }
                  className="mt-4 text-[13px] font-semibold text-[#18171D] hover:underline"
                >
                  {isRulesDefault ? 'Reset to recommended' : 'Reset'}
                </button>
              </section>

              {/* Barter collaborations */}
              <section className="rounded-[16px] border border-[#E2E0E6] bg-white p-5">
                <h2 className="text-[16px] font-semibold text-[#18171D]">
                  Barter collaborations
                </h2>
                <p className="mt-1 text-[13px] leading-snug text-[#686570]">
                  Whether brands can offer you a product-exchange deal instead of a paid one
                  — based on your Instagram follower count.
                </p>

                <p className="mt-3.5 flex items-center gap-2 text-[13px] font-semibold text-[#18171D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#18171D]" />
                  <span>
                    {draft.instagramFollowers < 10000
                      ? 'Available to you — under 10,000 Instagram followers'
                      : 'Unavailable — 10,000+ Instagram followers'}
                  </span>
                </p>

                <p className="mt-2 text-[12.5px] leading-snug text-[#686570]">
                  AI never takes a barter call, even if your AI agent is on. You&apos;ll
                  handle those yourself.
                </p>
              </section>
            </div>
          </div>
        )}
      </div>

      {/* C27 Modal */}
      <AddUnavailableDaysModal
        open={unavailModalOpen}
        onClose={() => setUnavailModalOpen(false)}
        existingBlocks={draft.unavailableDays}
        upcomingCalls={upcomingCalls}
        onAddBlock={(block) =>
          markChanged((prev) => ({
            ...prev,
            unavailableDays: [...prev.unavailableDays, block],
          }))
        }
      />

      <FloatingBookingLinkBar
        username={profile.username}
        onOpenPreview={() => navigate('/onboarding/website')}
      />

      {savedToast && <ToastNotification message="Availability settings saved" />}
    </CreatorAppShell>
  );
}
