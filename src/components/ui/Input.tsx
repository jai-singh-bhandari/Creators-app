import * as React from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  rightAdornment?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError, rightAdornment, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          ref={ref}
          className={cn(
            'h-[56px] w-full rounded-[10px] border bg-white px-4 text-[15px] text-[#18171D] placeholder:text-[#919199] transition-colors focus:outline-none',
            hasError
              ? 'border-[#DB332E] focus:border-[#DB332E]'
              : 'border-[#E2E0E6] focus:border-[#18171D]',
            rightAdornment ? 'pr-11' : '',
            className
          )}
          {...props}
        />
        {rightAdornment && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            {rightAdornment}
          </div>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
