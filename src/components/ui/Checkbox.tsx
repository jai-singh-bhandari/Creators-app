import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

interface CheckboxProps {
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  ariaLabel?: string;
}

export function Checkbox({ checked, disabled, onChange, ariaLabel }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={cn(
        'inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors',
        disabled
          ? 'cursor-not-allowed border-[#D9D9DC] bg-[#E5E5E8] text-white'
          : checked
          ? 'border-[#18171D] bg-[#18171D] text-white'
          : 'border-[#D1D0D6] bg-white hover:border-[#18171D]'
      )}
    >
      {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
    </button>
  );
}
