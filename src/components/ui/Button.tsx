import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18171D]/30 disabled:pointer-events-none select-none',
  {
    variants: {
      variant: {
        neutral: 'bg-[#18171D] text-white hover:bg-[#2a2833]',
        brand: 'bg-[#592EFF] text-white hover:bg-[#4922e6]',
        disabled: 'bg-[#E5E5E8] text-[#9A9AA1]',
        blockedMuted: 'bg-[#8A8A94] text-white',
        destructive: 'bg-[#D94848] text-white hover:bg-[#c53b3b]',
        destructiveOutline:
          'border border-[#D94848] bg-white text-[#D94848] hover:bg-[#FBE8E8]/50',
        secondary:
          'border border-[#E2E0E6] bg-white text-[#18171D] hover:bg-[#FAFAF8]',
        social:
          'border border-[#E2E0E6] bg-[#FAFAF8] text-[#18171D] hover:bg-[#F1F0EC]/70',
        ghost: 'bg-transparent text-[#686570] hover:text-[#18171D]',
        lofiPrimary: 'bg-[#4D4D4D] text-white hover:bg-[#3a3a3a]',
      },
      size: {
        modal: 'h-12 w-full rounded-[10px] px-5 text-[14px]',
        social: 'h-[42px] w-full rounded-[10px] px-4 text-[14px]',
        onboardingLg: 'h-16 rounded-[12px] px-7 text-[15px]',
        md: 'h-10 rounded-[10px] px-4 text-[14px]',
        sm: 'h-9 rounded-[8px] px-3.5 text-[13px]',
        xs: 'h-8 rounded-[8px] px-3 text-[12px]',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'modal',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, disabled, children, ...props }, ref) => {
    const resolvedVariant =
      disabled && (variant === 'neutral' || variant === 'brand' || !variant)
        ? 'disabled'
        : variant;

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(buttonVariants({ variant: resolvedVariant, size }), className)}
        {...props}
      >
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
