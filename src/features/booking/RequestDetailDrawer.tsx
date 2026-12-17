import { Calendar, Clock, CreditCard, Video, Phone } from 'lucide-react';
import { SlideOverDrawer } from '@/components/layout/SlideOverDrawer';
import { Button } from '@/components/ui/Button';
import type { CallRequest } from '@/types/booking';

interface RequestDetailDrawerProps {
  request: CallRequest | null;
  onClose: () => void;
  onDecline: (req: CallRequest) => void;
  onAccept: (req: CallRequest) => void;
  acceptLoading?: boolean;
}

export function RequestDetailDrawer({
  request,
  onClose,
  onDecline,
  onAccept,
  acceptLoading = false,
}: RequestDetailDrawerProps) {
  if (!request) return null;

  const CallIcon = request.callType === 'Video' ? Video : Phone;

  return (
    <SlideOverDrawer
      open={Boolean(request)}
      onClose={onClose}
      ariaLabel={`Call request from ${request.requesterName}`}
      header={
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F1F0EC] text-[15px] font-semibold text-[#686570]">
            {request.initials}
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#18171D]">
              {request.requesterName}
            </h2>
            <p className="text-[13px] text-[#686570]">
              {request.handle} · {request.memberSinceLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F1F0EC] px-2.5 py-1 text-[11.5px] font-medium text-[#353241]">
                {request.historyLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4E5] px-2.5 py-1 text-[11.5px] font-medium text-[#B06810]">
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>Respond in {request.respondByHours}h</span>
              </span>
            </div>
          </div>
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="destructiveOutline"
            size="md"
            onClick={() => onDecline(request)}
          >
            Decline
          </Button>
          <Button
            type="button"
            variant="neutral"
            size="md"
            isLoading={acceptLoading}
            onClick={() => onAccept(request)}
          >
            Accept
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Call Metadata Rows */}
        <div className="flex items-start gap-3">
          <CallIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#686570]" aria-hidden="true" />
          <div>
            <p className="text-[12px] text-[#686570]">Call</p>
            <p className="text-[14.5px] font-semibold text-[#18171D]">
              {request.callType} call · {request.durationMinutes} min
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#686570]" aria-hidden="true" />
          <div>
            <p className="text-[12px] text-[#686570]">When</p>
            <p className="text-[14.5px] font-semibold text-[#18171D]">
              {request.dateLabel} · {request.timeRangeLabel} {request.timezoneLabel}
            </p>
            {request.competingRequestsCount > 0 && (
              <p className="mt-0.5 text-[12.5px] text-[#686570]">
                {request.competingRequestsCount} other request for this time — the first one
                you accept gets the slot
              </p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CreditCard className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#686570]" aria-hidden="true" />
          <div>
            <p className="text-[12px] text-[#686570]">Payment</p>
            <p className="text-[14.5px] font-semibold text-[#18171D]">
              ₹{request.priceInr.toLocaleString('en-IN')} paid
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#686570]">
              Held safely until you accept. Refunded to {request.requesterName.split(' ')[0]}{' '}
              automatically if you decline.
            </p>
          </div>
        </div>

        {/* Message Box */}
        <div className="rounded-[12px] bg-[#F5F6F9] p-4">
          <p className="text-[12.5px] font-medium text-[#686570]">
            Message from {request.requesterName.split(' ')[0]}
          </p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[#18171D]">
            &ldquo;{request.message}&rdquo;
          </p>
        </div>
      </div>
    </SlideOverDrawer>
  );
}
