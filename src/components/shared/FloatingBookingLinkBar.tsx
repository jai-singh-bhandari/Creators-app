import { useState } from 'react';
import { ArrowUpRight, Check, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FloatingBookingLinkBarProps {
  username: string;
  onOpenPreview?: () => void;
}

export function FloatingBookingLinkBar({
  username,
  onOpenPreview,
}: FloatingBookingLinkBarProps) {
  const [copied, setCopied] = useState(false);
  const bookingUrl = `creator.link/${username || 'aisha'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(`https://${bookingUrl}`);
    } catch {
      // Clipboard fallback ignored in non-HTTPS environments
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed right-6 bottom-5 z-30 hidden items-center gap-3 rounded-[14px] border border-[#E2E0E6] bg-white px-4 py-2.5 shadow-figma-popover md:flex">
      <Globe className="h-4 w-4 shrink-0 text-[#686570]" aria-hidden="true" />
      <div className="pr-2">
        <p className="text-[11px] text-[#686570]">Your booking page</p>
        <p className="text-[13.5px] font-semibold text-[#18171D]">{bookingUrl}</p>
      </div>
      <Button type="button" variant="secondary" size="sm" onClick={handleCopy}>
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#1A9E58]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          'Copy'
        )}
      </Button>
      <Button type="button" variant="neutral" size="sm" onClick={onOpenPreview}>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Open</span>
      </Button>
    </div>
  );
}
