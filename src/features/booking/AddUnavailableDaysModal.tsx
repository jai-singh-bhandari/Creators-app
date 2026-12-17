import { useMemo, useState } from 'react';
import { AlertTriangle, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { DashboardModalShell } from '@/components/layout/DashboardModalShell';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/utils/cn';
import type { UnavailableDateBlock, UpcomingCall } from '@/types/booking';

interface AddUnavailableDaysModalProps {
  open: boolean;
  onClose: () => void;
  existingBlocks: UnavailableDateBlock[];
  upcomingCalls: UpcomingCall[];
  onAddBlock: (block: UnavailableDateBlock) => void;
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function toIso(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatReadable(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function AddUnavailableDaysModal({
  open,
  onClose,
  existingBlocks,
  upcomingCalls,
  onAddBlock,
}: AddUnavailableDaysModalProps) {
  // Default to October 2026 matching Figma C27
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(9); // 0-indexed => October
  const [startIso, setStartIso] = useState<string>('2026-10-20');
  const [endIso, setEndIso] = useState<string>('2026-10-22');
  const [note, setNote] = useState('Goa shoot');

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  // Monday-first offset (0 = Mon ... 6 = Sun)
  const firstDayOffset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;

  const isDateAlreadyBlocked = (iso: string): UnavailableDateBlock | undefined =>
    existingBlocks.find((b) => iso >= b.startDateIso && iso <= b.endDateIso);

  const handleDayClick = (day: number) => {
    const clicked = toIso(viewYear, viewMonth, day);
    if (isDateAlreadyBlocked(clicked)) return;

    if (!startIso || (startIso && endIso && startIso !== endIso)) {
      setStartIso(clicked);
      setEndIso(clicked);
    } else if (clicked < startIso) {
      setStartIso(clicked);
      setEndIso(clicked);
    } else {
      setEndIso(clicked);
    }
  };

  const selectedDayCount = useMemo(() => {
    if (!startIso || !endIso) return 0;
    const s = new Date(startIso).getTime();
    const e = new Date(endIso).getTime();
    return Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
  }, [startIso, endIso]);

  const conflictingCalls = useMemo(() => {
    if (!startIso || !endIso) return [];
    return upcomingCalls.filter(
      (call) => call.dateIso >= startIso && call.dateIso <= endIso
    );
  }, [upcomingCalls, startIso, endIso]);

  const handleConfirm = () => {
    if (!startIso || !endIso) return;
    const [y, m, d1] = startIso.split('-').map(Number);
    const d2 = Number(endIso.split('-')[2]);
    const shortMonth = new Date(y, m - 1, d1)
      .toLocaleDateString('en-US', { month: 'short' })
      .toUpperCase();

    onAddBlock({
      id: `unavail-${Date.now()}`,
      monthLabel: shortMonth,
      rangeDisplay: d1 === d2 ? `${d1}` : `${d1}–${d2}`,
      startDateIso: startIso,
      endDateIso: endIso,
      note: note.trim() || 'Unavailable all day',
    });
    onClose();
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  return (
    <DashboardModalShell
      open={open}
      onClose={onClose}
      title="Add unavailable days"
      subtitle="Pick the days you're not available. No one can book you on these days."
    >
      {/* Calendar Card */}
      <div className="rounded-[14px] border border-[#E2E0E6] p-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            aria-label="Previous month"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#686570] hover:bg-[#F5F6F9]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-[14.5px] font-semibold text-[#18171D]">{monthLabel}</span>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#686570] hover:bg-[#F5F6F9]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-7 text-center text-[12px] font-medium text-[#919199]">
          {WEEKDAYS.map((w) => (
            <span key={w} className="py-1">
              {w}
            </span>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-[13.5px]">
          {Array.from({ length: firstDayOffset }).map((_, i) => (
            <span key={`pad-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, idx) => {
            const day = idx + 1;
            const iso = toIso(viewYear, viewMonth, day);
            const blocked = isDateAlreadyBlocked(iso);
            const isPastMock = viewYear === 2026 && viewMonth === 9 && day <= 11;
            const isStart = iso === startIso;
            const isEnd = iso === endIso;
            const isInRange = Boolean(startIso && endIso && iso > startIso && iso < endIso);

            return (
              <button
                key={day}
                type="button"
                disabled={Boolean(blocked) || isPastMock}
                onClick={() => handleDayClick(day)}
                className={cn(
                  'mx-auto flex h-9 w-11 items-center justify-center rounded-[8px] font-medium transition-colors',
                  blocked || isPastMock
                    ? 'cursor-not-allowed text-[#C5C5CA]'
                    : isStart || isEnd
                    ? 'bg-[#18171D] text-white'
                    : isInRange
                    ? 'bg-[#E5E5E8] text-[#18171D]'
                    : 'text-[#18171D] hover:bg-[#F5F6F9]'
                )}
              >
                {day}
              </button>
            );
          })}
        </div>

        {existingBlocks.length > 0 && (
          <p className="mt-3 border-t border-[#F0EEEB] pt-2.5 text-[12px] text-[#919199]">
            {existingBlocks[0].monthLabel.charAt(0) +
              existingBlocks[0].monthLabel.slice(1).toLowerCase()}{' '}
            {existingBlocks[0].rangeDisplay} is already unavailable ({existingBlocks[0].note})
          </p>
        )}
      </div>

      {/* Selected Range Summary Pill */}
      {startIso && endIso && (
        <div className="mt-3.5 flex items-center gap-2 rounded-[10px] bg-[#F1F0EC] px-3.5 py-2.5 text-[13px] font-medium text-[#18171D]">
          <Calendar className="h-4 w-4 text-[#686570]" aria-hidden="true" />
          <span>
            {formatReadable(startIso)}
            {endIso !== startIso ? ` – ${formatReadable(endIso)}` : ''} · {selectedDayCount}{' '}
            {selectedDayCount === 1 ? 'day' : 'days'} unavailable
          </span>
        </div>
      )}

      {/* Optional Note */}
      <div className="mt-4">
        <label
          htmlFor="unavailable-note"
          className="mb-1.5 block text-[13px] font-medium text-[#18171D]"
        >
          Note for yourself (optional)
        </label>
        <Input
          id="unavailable-note"
          placeholder="e.g. Goa shoot"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="h-11 text-[14px]"
        />
      </div>

      {/* Amber Booked-Call Conflict Warning Banner (C27 #FFF4E5 / #B06810) */}
      {conflictingCalls.length > 0 && (
        <div className="mt-4 rounded-[12px] bg-[#FFF4E5] p-4 text-[#B06810]">
          <div className="flex items-center gap-2 text-[13.5px] font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {conflictingCalls.length} booked{' '}
              {conflictingCalls.length === 1 ? 'call falls' : 'calls fall'} on these days
            </span>
          </div>
          <ul className="mt-2 space-y-1 text-[13px] text-[#353241]">
            {conflictingCalls.map((c) => (
              <li key={c.id}>
                <strong className="font-semibold text-[#18171D]">{c.callerName}</strong>{' '}
                <span className="text-[#686570]">
                  {c.dateDisplay} · {c.startTimeLabel} · {c.callType}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-[12px] leading-snug text-[#B06810]">
            These calls stay booked. If you can&apos;t make one, cancel it from Upcoming —
            they&apos;ll get your booking link to pick another time.
          </p>
        </div>
      )}

      {/* Footer Actions */}
      <div className="mt-5 flex items-center justify-end gap-2.5">
        <Button type="button" variant="secondary" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="neutral"
          size="md"
          disabled={!startIso}
          onClick={handleConfirm}
        >
          Add unavailable days
        </Button>
      </div>
    </DashboardModalShell>
  );
}
