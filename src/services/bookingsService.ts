import type {
  AvailabilitySettings,
  CallRequest,
  DeclineRequestPayload,
  UpcomingCall,
} from '@/types/booking';

export const INITIAL_AVAILABILITY: AvailabilitySettings = {
  timezone: 'Asia/Kolkata (IST)',
  weeklyHours: [
    {
      day: 'Monday',
      enabled: true,
      slots: [
        { id: 'mon-1', start: '10:00 AM', end: '1:00 PM' },
        { id: 'mon-2', start: '3:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Tuesday',
      enabled: true,
      slots: [
        { id: 'tue-1', start: '10:00 AM', end: '1:00 PM' },
        { id: 'tue-2', start: '2:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Wednesday',
      enabled: true,
      slots: [{ id: 'wed-1', start: '10:00 AM', end: '6:00 PM' }],
    },
    {
      day: 'Thursday',
      enabled: true,
      slots: [
        { id: 'thu-1', start: '11:00 AM', end: '1:00 PM' },
        { id: 'thu-2', start: '2:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Friday',
      enabled: true,
      slots: [{ id: 'fri-1', start: '10:00 AM', end: '4:00 PM' }],
    },
    {
      day: 'Saturday',
      enabled: true,
      slots: [{ id: 'sat-1', start: '11:00 AM', end: '2:00 PM' }],
    },
    {
      day: 'Sunday',
      enabled: false,
      slots: [],
    },
  ],
  unavailableDays: [
    {
      id: 'unavail-1',
      monthLabel: 'OCT',
      rangeDisplay: '15–18',
      startDateIso: '2026-10-15',
      endDateIso: '2026-10-18',
      note: 'Travelling',
    },
  ],
  rules: {
    breakMinutes: 15,
    noticeHours: 24,
    bookAheadDays: 30,
  },
  instagramFollowers: 8400, // Under 10,000 => Barter eligible per C5
};

export const INITIAL_REQUESTS: CallRequest[] = [
  {
    id: 'req-priya',
    audience: 'Fans',
    requesterName: 'Priya Sharma',
    handle: '@priya.wellness',
    initials: 'P',
    isFirstTime: true,
    historyLabel: 'First-time booking',
    memberSinceLabel: 'Fan since Aug 2026',
    callType: 'Video',
    durationMinutes: 30,
    priceInr: 1500,
    dateLabel: 'Thu, Oct 8',
    timeRangeLabel: '4:00 – 4:30 PM',
    timezoneLabel: 'IST',
    respondByHours: 22,
    competingRequestsCount: 1,
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: 'req-rohan',
    audience: 'Fans',
    requesterName: 'Rohan Mehta',
    handle: '@rohan.lifts',
    initials: 'R',
    isFirstTime: false,
    historyLabel: 'Booked 2 calls before',
    memberSinceLabel: 'Fan since May 2026',
    callType: 'Voice',
    durationMinutes: 15,
    priceInr: 800,
    dateLabel: 'Fri, Oct 9',
    timeRangeLabel: '11:00 – 11:15 AM',
    timezoneLabel: 'IST',
    respondByHours: 40,
    competingRequestsCount: 0,
    message: 'Quick fitness Q&A, following up on your last reel.',
  },
  {
    id: 'req-nike',
    audience: 'Brands',
    requesterName: 'Nike India',
    handle: '@nike.collabs',
    initials: 'N',
    isFirstTime: true,
    historyLabel: 'Brand campaign enquiry',
    memberSinceLabel: 'Verified Brand',
    callType: 'Video',
    durationMinutes: 30,
    priceInr: 5000,
    dateLabel: 'Sat, Oct 10',
    timeRangeLabel: '3:00 – 3:30 PM',
    timezoneLabel: 'IST',
    respondByHours: 18,
    competingRequestsCount: 0,
    message: 'Nike wants a collab call — Q4 running club launch & paid reel integration.',
  },
];

export const INITIAL_UPCOMING_CALLS: UpcomingCall[] = [
  {
    id: 'call-kabir',
    audience: 'Fans',
    callerName: 'Kabir Singh',
    initials: 'K',
    dayTag: 'TODAY',
    dayNum: '5',
    dateIso: '2026-10-05',
    dateDisplay: 'Today',
    startTimeLabel: '4:00 PM',
    timeRangeLabel: '4:00 – 4:30 PM',
    callType: 'Video',
    durationMinutes: 30,
    priceInr: 1500,
    minutesUntilStart: 135, // 2h 15m default (Main); can switch to 8 (C48) or -2 (C50)
    opensAtLabel: '3:50 PM',
  },
  {
    id: 'call-ananya',
    audience: 'Fans',
    callerName: 'Ananya Rao',
    initials: 'A',
    dayTag: 'WED',
    dayNum: '7',
    dateIso: '2026-10-21', // Matches C27 booked call conflict on Oct 21!
    dateDisplay: 'Wed, Oct 21',
    startTimeLabel: '6:00 PM',
    timeRangeLabel: '6:00 – 6:15 PM',
    callType: 'Voice',
    durationMinutes: 15,
    priceInr: 800,
    minutesUntilStart: 2880,
    opensAtLabel: '5:50 PM',
  },
  {
    id: 'call-meera',
    audience: 'Fans',
    callerName: 'Meera Iyer',
    initials: 'M',
    dayTag: 'SAT',
    dayNum: '10',
    dateIso: '2026-10-10',
    dateDisplay: 'Sat, Oct 10',
    startTimeLabel: '12:00 PM',
    timeRangeLabel: '12:00 – 12:30 PM',
    callType: 'Video',
    durationMinutes: 30,
    priceInr: 1500,
    minutesUntilStart: 7200,
    opensAtLabel: '11:50 AM',
  },
  {
    id: 'call-mamaearth',
    audience: 'Brands',
    callerName: 'Mamaearth',
    initials: 'M',
    dayTag: 'THU',
    dayNum: '22',
    dateIso: '2026-10-22', // Matches C27 booked call conflict on Oct 22!
    dateDisplay: 'Thu, Oct 22',
    startTimeLabel: '2:00 PM',
    timeRangeLabel: '2:00 – 2:30 PM',
    callType: 'Video',
    durationMinutes: 30,
    priceInr: 3500,
    minutesUntilStart: 24480,
    opensAtLabel: '1:50 PM',
  },
];

function delay(ms = 220): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const bookingsService = {
  async saveAvailability(settings: AvailabilitySettings): Promise<AvailabilitySettings> {
    await delay(260);
    return settings;
  },

  async declineRequest(payload: DeclineRequestPayload): Promise<{ refundedInr: number }> {
    await delay(280);
    return { refundedInr: payload.requestId === 'req-priya' ? 1500 : 800 };
  },

  async acceptRequest(_requestId: string): Promise<{ ok: true }> {
    await delay(260);
    return { ok: true };
  },
};
