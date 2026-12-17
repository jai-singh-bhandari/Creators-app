import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { formatSlotsSummary, slotsMatch } from '@/utils/timeSlots';
import type { DayAvailability, DayOfWeek } from '@/types/booking';

interface CopyHoursPopoverProps {
  sourceDay: DayAvailability;
  allDays: DayAvailability[];
  onApply: (targetDays: DayOfWeek[]) => void;
  onClose: () => void;
}

const SHORT_DAY: Record<DayOfWeek, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export function CopyHoursPopover({
  sourceDay,
  allDays,
  onApply,
  onClose,
}: CopyHoursPopoverProps) {
  const otherDays = useMemo(
    () => allDays.filter((d) => d.day !== sourceDay.day),
    [allDays, sourceDay.day]
  );

  const matchingDays = useMemo(
    () =>
      otherDays
        .filter(
          (d) =>
            d.enabled === sourceDay.enabled &&
            slotsMatch(d.slots, sourceDay.slots)
        )
        .map((d) => d.day),
    [otherDays, sourceDay]
  );

  const [selected, setSelected] = useState<DayOfWeek[]>(() => {
    const eligible = otherDays.filter((d) => !matchingDays.includes(d.day));
    // Match Figma C26 (default weekdays Tue-Fri) & C26b (next non-matching weekday/Saturday)
    const weekdays = eligible
      .filter((d) => d.day !== 'Sunday' && d.day !== 'Saturday')
      .map((d) => d.day);
    if (weekdays.length > 0) return weekdays;
    const firstNonSunday = eligible.find((d) => d.day !== 'Sunday');
    return firstNonSunday ? [firstNonSunday.day] : [];
  });

  const toggleDay = (day: DayOfWeek) => {
    setSelected((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const matchingSummary =
    matchingDays.length > 0
      ? `${matchingDays
          .slice(0, -1)
          .map((d) => SHORT_DAY[d])
          .join(', ')}${matchingDays.length > 1 ? ' and ' : ''}${
          SHORT_DAY[matchingDays[matchingDays.length - 1]]
        } already have these hours — nothing to copy there.`
      : '';

  const ctaLabel =
    selected.length === 0
      ? 'Select days'
      : selected.length === 1
      ? `Copy to ${selected[0]}`
      : `Copy to ${selected.length} days`;

  return (
    <div
      role="dialog"
      aria-label={`Copy ${sourceDay.day}'s hours`}
      className="absolute right-0 top-full z-40 mt-2 w-[310px] rounded-[16px] border border-[#E2E0E6] bg-white p-5 shadow-figma-popover"
    >
      <h3 className="text-[15px] font-semibold text-[#18171D]">
        Copy {sourceDay.day}&apos;s hours to
      </h3>
      <p className="mt-0.5 text-[12.5px] text-[#686570]">
        {sourceDay.enabled && sourceDay.slots.length > 0
          ? formatSlotsSummary(sourceDay.slots)
          : 'Unavailable'}
      </p>

      {matchingSummary && (
        <div className="mt-3 rounded-[10px] bg-[#F1F0EC] px-3 py-2.5 text-[12px] leading-snug text-[#353241]">
          {matchingSummary}
        </div>
      )}

      <ul className="mt-3.5 space-y-2.5">
        {otherDays.map((item) => {
          const isSame = matchingDays.includes(item.day);
          const isChecked = isSame || selected.includes(item.day);

          return (
            <li
              key={item.day}
              className="flex items-center justify-between text-[13.5px]"
            >
              <label
                className={`flex items-center gap-2.5 ${
                  isSame ? 'cursor-not-allowed text-[#9A9AA1]' : 'cursor-pointer text-[#18171D]'
                }`}
              >
                <Checkbox
                  checked={isChecked}
                  disabled={isSame}
                  onChange={() => toggleDay(item.day)}
                  ariaLabel={`Copy to ${item.day}`}
                />
                <span>{item.day}</span>
              </label>
              {isSame ? (
                <span className="text-[12px] text-[#9A9AA1]">Same hours</span>
              ) : !item.enabled ? (
                <span className="text-[12px] text-[#686570]">Turns it on</span>
              ) : null}
            </li>
          );
        })}
      </ul>

      <p className="mt-3.5 text-[11.5px] text-[#686570]">
        Replaces the hours on the days you pick.
      </p>

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="neutral"
          size="sm"
          disabled={selected.length === 0}
          onClick={() => onApply(selected)}
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
