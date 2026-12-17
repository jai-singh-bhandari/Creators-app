export type CallType = 'Video' | 'Voice';
export type BookingAudience = 'Fans' | 'Brands';
export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface TimeRangeSlot {
  id: string;
  start: string; // e.g. "10:00 AM"
  end: string; // e.g. "1:00 PM"
}

export interface DayAvailability {
  day: DayOfWeek;
  enabled: boolean;
  slots: TimeRangeSlot[];
}

export interface UnavailableDateBlock {
  id: string;
  monthLabel: string; // e.g. "OCT"
  rangeDisplay: string; // e.g. "15–18"
  startDateIso: string; // e.g. "2026-10-15"
  endDateIso: string; // e.g. "2026-10-18"
  note: string;
}

export interface BookingRules {
  breakMinutes: number;
  noticeHours: number;
  bookAheadDays: number;
}

export interface AvailabilitySettings {
  timezone: string;
  weeklyHours: DayAvailability[];
  unavailableDays: UnavailableDateBlock[];
  rules: BookingRules;
  instagramFollowers: number;
}

export interface CallRequest {
  id: string;
  audience: BookingAudience;
  requesterName: string;
  handle: string;
  avatarUrl?: string;
  initials: string;
  isFirstTime: boolean;
  historyLabel: string; // e.g. "First-time booking" | "Booked 2 calls before"
  memberSinceLabel: string; // e.g. "Fan since Aug 2026"
  callType: CallType;
  durationMinutes: number;
  priceInr: number;
  dateLabel: string; // e.g. "Thu, Oct 8"
  timeRangeLabel: string; // e.g. "4:00 – 4:30 PM"
  timezoneLabel: string; // e.g. "IST"
  respondByHours: number;
  competingRequestsCount: number;
  message: string;
}

export interface UpcomingCall {
  id: string;
  audience: BookingAudience;
  callerName: string;
  initials: string;
  avatarUrl?: string;
  dayTag: string; // e.g. "TODAY" | "WED" | "SAT"
  dayNum: string; // e.g. "5" | "7" | "10"
  dateIso: string; // e.g. "2026-10-21"
  dateDisplay: string; // e.g. "Today" | "Wed, Oct 21"
  startTimeLabel: string; // e.g. "4:00 PM"
  timeRangeLabel: string; // e.g. "4:00 – 4:30 PM"
  callType: CallType;
  durationMinutes: number;
  priceInr: number;
  /** Offset in minutes relative to now (>10 = waiting, 0..10 = joinWindowOpen, <0 = started/live) */
  minutesUntilStart: number;
  opensAtLabel: string;
}

export interface DeclineRequestPayload {
  requestId: string;
  reason: string;
  note: string;
  sendBookingLink: boolean;
}
