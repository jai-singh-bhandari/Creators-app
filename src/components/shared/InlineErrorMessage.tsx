import { AlertTriangle } from 'lucide-react';
import { cn } from '@/utils/cn';

interface InlineErrorMessageProps {
  message?: string;
  centered?: boolean;
  className?: string;
}

export function InlineErrorMessage({
  message,
  centered = false,
  className,
}: InlineErrorMessageProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={cn(
        'flex items-center gap-1.5 text-[12.5px] font-normal text-[#DB332E]',
        centered ? 'justify-center' : 'justify-start',
        className
      )}
    >
      <AlertTriangle className="h-3.5 w-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
