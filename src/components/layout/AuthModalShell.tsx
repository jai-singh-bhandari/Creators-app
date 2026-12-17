import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/utils/cn';

interface AuthModalShellProps {
  size?: 'md' | 'sm';
  onBack?: () => void;
  backAriaLabel?: string;
  className?: string;
  children: React.ReactNode;
}

export function AuthModalShell({
  size = 'md',
  onBack,
  backAriaLabel = 'Go back',
  className,
  children,
}: AuthModalShellProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className={cn(
        'relative w-full rounded-[20px] border border-[#E2E0E6] bg-white shadow-figma-modal',
        size === 'md'
          ? 'max-w-[560px] px-6 py-8 sm:px-[49px] sm:py-10'
          : 'max-w-[440px] px-6 py-8 sm:px-[41px] sm:py-9',
        className
      )}
    >
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label={backAriaLabel}
          className="mb-4 inline-flex h-8 w-8 -ml-1.5 items-center justify-center rounded-full text-[#686570] transition-colors hover:bg-[#F5F6F9] hover:text-[#18171D]"
        >
          <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      )}
      {children}
    </div>
  );
}
