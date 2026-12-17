import type { TimeRangeSlot } from '@/types/booking';

export const HALF_HOUR_OPTIONS: string[] = [
  '8:00 AM',
  '8:30 AM',
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

export function timeLabelToMinutes(label: string): number {
  const match = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function isTimeInExistingSlots(
  timeLabel: string,
  slots: TimeRangeSlot[],
  excludeSlotId?: string
): boolean {
  const m = timeLabelToMinutes(timeLabel);
  return slots.some((slot) => {
    if (excludeSlotId && slot.id === excludeSlotId) return false;
    const s = timeLabelToMinutes(slot.start);
    const e = timeLabelToMinutes(slot.end);
    return m >= s && m <= e;
  });
}

export function formatSlotShort(slot: TimeRangeSlot): string {
  // Matches Figma style like "10:00 AM – 1:00 PM" or "3:00 – 6:00 PM"
  const startParts = slot.start.split(' ');
  const endParts = slot.end.split(' ');
  if (startParts[1] === endParts[1] && startParts[1] === 'PM' && slot.start.startsWith('3:')) {
    return `${startParts[0]} – ${slot.end}`;
  }
  return `${slot.start} – ${slot.end}`;
}

export function slotsMatch(a: TimeRangeSlot[], b: TimeRangeSlot[]): boolean {
  if (a.length !== b.length) return false;
  return a.every(
    (slot, idx) => slot.start === b[idx]?.start && slot.end === b[idx]?.end
  );
}

export function formatSlotsSummary(slots: TimeRangeSlot[]): string {
  return slots.map(formatSlotShort).join(', ');
}
