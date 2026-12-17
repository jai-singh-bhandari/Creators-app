import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import { DashboardModalShell } from '@/components/layout/DashboardModalShell';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { declineRequestSchema } from '@/utils/validation';
import { cn } from '@/utils/cn';
import type { CallRequest, DeclineRequestPayload } from '@/types/booking';

interface DeclineRequestModalProps {
  request: CallRequest | null;
  onClose: () => void;
  onConfirm: (payload: DeclineRequestPayload) => Promise<void>;
}

const DECLINE_REASONS = [
  "I'm not available then",
  'Not something I offer',
  'Fully booked this week',
  'Other',
];

export function DeclineRequestModal({
  request,
  onClose,
  onConfirm,
}: DeclineRequestModalProps) {
  const [reason, setReason] = useState(DECLINE_REASONS[0]);
  const [note, setNote] = useState('');
  const [sendBookingLink, setSendBookingLink] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (!request) return null;

  const firstName = request.requesterName.split(' ')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = declineRequestSchema.safeParse({
      reason,
      note,
      sendBookingLink,
    });
    if (!parsed.success) return;

    setSubmitting(true);
    try {
      await onConfirm({
        requestId: request.id,
        reason: parsed.data.reason,
        note: parsed.data.note,
        sendBookingLink: parsed.data.sendBookingLink,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardModalShell
      open={Boolean(request)}
      onClose={onClose}
      title={`Decline ${firstName}'s request?`}
      subtitle={`${request.dateLabel} · ${request.timeRangeLabel.split('–')[0].trim()} · ${
        request.callType
      } · ${request.durationMinutes} min · ₹${request.priceInr.toLocaleString('en-IN')}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Reason Radio Chips */}
        <div>
          <p className="text-[13px] font-semibold text-[#18171D]">Reason</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {DECLINE_REASONS.map((item) => {
              const selected = reason === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setReason(item)}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors',
                    selected
                      ? 'bg-[#18171D] text-white'
                      : 'border border-[#E2E0E6] bg-white text-[#18171D] hover:bg-[#FAFAF8]'
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message for Requester */}
        <div>
          <label
            htmlFor="decline-note"
            className="block text-[13px] font-semibold text-[#18171D]"
          >
            Message for {firstName}{' '}
            <span className="font-normal text-[#919199]">(optional)</span>
          </label>
          <p className="mt-0.5 text-[12px] text-[#686570]">
            {firstName} will see this. A short note on why helps.
          </p>
          <div className="relative mt-2">
            <textarea
              id="decline-note"
              rows={3}
              maxLength={300}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`e.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
              className="w-full resize-none rounded-[12px] border border-[#E2E0E6] px-3.5 py-3 pb-7 text-[13.5px] text-[#18171D] placeholder:text-[#919199] focus:border-[#18171D] focus:outline-none"
            />
            <span className="pointer-events-none absolute right-3 bottom-2.5 text-[11.5px] text-[#919199]">
              {note.length} / 300
            </span>
          </div>
        </div>

        {/* Send Booking Link Checkbox */}
        <label className="flex cursor-pointer items-start gap-2.5">
          <div className="mt-0.5">
            <Checkbox
              checked={sendBookingLink}
              onChange={setSendBookingLink}
              ariaLabel="Send my booking link"
            />
          </div>
          <div>
            <p className="text-[13.5px] font-semibold text-[#18171D]">
              Send my booking link so {firstName} can pick another time
            </p>
            <p className="text-[12px] text-[#686570]">
              They&apos;ll see your open times for the next 30 days.
            </p>
          </div>
        </label>

        {/* Refund Info Strip */}
        <div className="flex items-center gap-2.5 rounded-[10px] bg-[#F5F6F9] px-3.5 py-3 text-[12.5px] text-[#353241]">
          <CreditCard className="h-4 w-4 shrink-0 text-[#686570]" aria-hidden="true" />
          <span>
            {firstName} gets her ₹{request.priceInr.toLocaleString('en-IN')} back
            automatically. The slot opens up for others.
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 pt-1">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="destructive"
            size="md"
            isLoading={submitting}
          >
            Decline request
          </Button>
        </div>
      </form>
    </DashboardModalShell>
  );
}
