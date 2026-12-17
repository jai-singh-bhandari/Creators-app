import { Video, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { UpcomingCall } from '@/types/booking';

interface GlobalCallNotificationToastProps {
  call: UpcomingCall | null;
  mode: 'upcoming' | 'live';
  onDismiss: () => void;
  onSnooze?: () => void;
  onJoin: (call: UpcomingCall) => void;
}

export function GlobalCallNotificationToast({
  call,
  mode,
  onDismiss,
  onSnooze,
  onJoin,
}: GlobalCallNotificationToastProps) {
  if (!call) return null;

  const firstName = call.callerName.split(' ')[0];

  return (
    <div
      role="alert"
      className="fixed top-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-[360px] rounded-[16px] border border-[#E2E0E6] bg-white p-4 shadow-figma-popover"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F0EC] text-[14px] font-semibold text-[#353241]">
            {call.initials}
          </span>
          <div>
            {mode === 'live' ? (
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.06em] text-[#D94848] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D94848]" />
                <span>LIVE NOW</span>
              </p>
            ) : (
              <p className="text-[11px] font-semibold tracking-[0.06em] text-[#686570] uppercase">
                STARTS IN {Math.max(1, call.minutesUntilStart)} MIN
              </p>
            )}
            <p className="mt-0.5 text-[14.5px] font-semibold leading-snug text-[#18171D]">
              {mode === 'live'
                ? `${firstName} is waiting — your call has started`
                : `Your call with ${firstName} is coming up`}
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#686570]">
              {call.callerName} · {call.callType} · {call.durationMinutes} min
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss call notification"
          className="text-[#919199] hover:text-[#18171D]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        {mode === 'live' ? (
          <>
            <Button type="button" variant="secondary" size="sm" onClick={onDismiss}>
              Dismiss
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => onJoin(call)}
            >
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Join now</span>
            </Button>
          </>
        ) : (
          <>
            <Button type="button" variant="secondary" size="sm" onClick={onSnooze}>
              Remind me in 5 min
            </Button>
            <Button
              type="button"
              variant="neutral"
              size="sm"
              onClick={() => onJoin(call)}
            >
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open lobby</span>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
