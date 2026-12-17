import { Check } from 'lucide-react';

interface ToastNotificationProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ToastNotification({
  message,
  actionLabel,
  onAction,
}: ToastNotificationProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 flex h-[41px] -translate-x-1/2 items-center gap-3 rounded-[10px] bg-[#1A9E58] px-4 text-[13.5px] font-medium text-white shadow-figma-toast lg:left-[calc(50%+132px)]"
    >
      <Check className="h-4 w-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
      <span className="whitespace-nowrap">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="ml-1 font-semibold underline underline-offset-2 hover:opacity-90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
