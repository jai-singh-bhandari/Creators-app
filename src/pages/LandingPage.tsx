import { useRef, useState } from 'react';
import { AuthModalFlow } from '@/features/auth/AuthModalFlow';
import { Button } from '@/components/ui/Button';

export function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false);
  const heroMediaRef = useRef<HTMLDivElement | null>(null);

  if (authOpen) {
    return <AuthModalFlow initialStep="entry-email" onDismiss={() => setAuthOpen(false)} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#18171D]">
      {/* Top Navbar (matches blurred navbar visible in 3a–3f) */}
      <header className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10">
        <div className="flex items-center gap-2">
          <span className="inline-block h-7 w-7 rounded-[6px] bg-[#18171D]" />
          <span className="text-[15px] font-bold tracking-tight">Creators.app</span>
        </div>

        <nav className="hidden items-center gap-8 text-[14px] font-medium text-[#686570] md:flex">
          <a href="#features" className="hover:text-[#18171D]">
            Nav 1
          </a>
          <a href="#features" className="hover:text-[#18171D]">
            Nav 2
          </a>
          <a href="#features" className="hover:text-[#18171D]">
            Nav 3
          </a>
          <a href="#features" className="hover:text-[#18171D]">
            Nav 4
          </a>
        </nav>

        <Button
          type="button"
          variant="lofiPrimary"
          size="sm"
          onClick={() => setAuthOpen(true)}
        >
          Join as a Creator
        </Button>
      </header>

      {/* Hero Section matching Figma Hero.png (1440×1331 proportions) */}
      <main className="mx-auto flex max-w-[1060px] flex-col items-center px-6 pt-16 pb-24 text-center sm:pt-20">
        <p className="text-[11px] font-medium tracking-[0.16em] text-[#686570] uppercase">
          PLACEHOLDER EYEBROW TEXT
        </p>

        <h1 className="mt-4 max-w-[660px] text-[36px] leading-[1.12] font-bold tracking-tight text-[#2E2E2E] sm:text-[52px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>

        <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-[#686570] sm:text-[16px]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <Button
            type="button"
            variant="lofiPrimary"
            className="h-[41px] w-[120px] rounded-[6px] text-[13.5px] font-medium"
            onClick={() => setAuthOpen(true)}
          >
            Get Started
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="h-[41px] w-[132px] rounded-[6px] border-[#D9D9D9] bg-white text-[13.5px] font-medium text-[#2E2E2E]"
            onClick={() =>
              heroMediaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }
          >
            Learn More
          </Button>
        </div>

        <div
          id="features"
          ref={heroMediaRef}
          className="mt-12 flex h-[280px] w-full max-w-[1000px] items-center justify-center bg-[#D9D9D9] sm:h-[460px]"
        >
          <span className="text-[13px] font-medium tracking-[0.06em] text-[#686570] uppercase">
            IMAGE PLACEHOLDER
          </span>
        </div>
      </main>
    </div>
  );
}
