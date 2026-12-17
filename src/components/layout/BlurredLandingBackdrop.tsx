import React from 'react';
import { cn } from '@/utils/cn';

interface BlurredLandingBackdropProps {
  intensity?: 'light' | 'medium' | 'dark';
  onBackdropClick?: () => void;
  children: React.ReactNode;
}

export function BlurredLandingBackdrop({
  intensity = 'light',
  onBackdropClick,
  children,
}: BlurredLandingBackdropProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FEFEFE]">
      {/* Blurred Landing Header + Hero Layer matching Figma 3a–3f backdrop */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none select-none transition-all duration-200',
          intensity === 'light' && 'opacity-35 blur-[3px]',
          intensity === 'medium' && 'opacity-55 blur-[5px] brightness-95',
          intensity === 'dark' && 'opacity-65 blur-[6px] brightness-90'
        )}
      >
        {/* Top Blurred Navbar visible in 3a–3f */}
        <header className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10">
          <div className="h-8 w-24 rounded-[4px] bg-[#E5E5E8]" />
          <nav className="hidden items-center gap-8 text-[14px] text-[#686570] md:flex">
            <span>Nav 1</span>
            <span>Nav 2</span>
            <span>Nav 3</span>
            <span>Nav 4</span>
          </nav>
          <div className="rounded-[6px] bg-[#4D4D4D] px-4 py-2 text-[13px] font-medium text-white">
            Join as a Creator
          </div>
        </header>

        {/* Blurred Hero Content */}
        <div className="mx-auto flex max-w-[1000px] flex-col items-center px-6 pt-16 text-center">
          <p className="text-[11px] tracking-[0.14em] text-[#919199] uppercase">
            PLACEHOLDER EYEBROW TEXT
          </p>
          <h2 className="mt-4 max-w-[640px] text-[36px] leading-[1.15] font-bold text-[#2E2E2E] sm:text-[48px]">
            Lo-Fi Dummy Headline Goes Here
          </h2>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#686570]">
            Placeholder supporting copy for the dummy landing page. This text stands in for real
            messaging until content is finalized.
          </p>
          <div className="mt-7 flex items-center gap-3">
            <div className="h-[41px] w-[120px] rounded-[6px] bg-[#4D4D4D]" />
            <div className="h-[41px] w-[132px] rounded-[6px] border border-[#D9D9D9] bg-white" />
          </div>
          <div className="mt-10 h-[360px] w-full rounded-[4px] bg-[#D9D9D9] sm:h-[460px]" />
        </div>
      </div>

      {/* Modal Scrim + Centering Container */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onBackdropClick?.();
        }}
        className={cn(
          'fixed inset-0 z-40 flex items-center justify-center overflow-y-auto px-4 py-8',
          intensity === 'dark' ? 'bg-black/15' : 'bg-white/20'
        )}
      >
        {children}
      </div>
    </div>
  );
}
