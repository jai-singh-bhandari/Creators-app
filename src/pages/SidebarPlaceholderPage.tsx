import { useNavigate } from 'react-router-dom';
import { Calendar, Sparkles } from 'lucide-react';
import { CreatorAppShell } from '@/components/layout/CreatorAppShell';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/hooks/useAppState';

interface SidebarPlaceholderPageProps {
  title: string;
  description: string;
}

export function SidebarPlaceholderPage({
  title,
  description,
}: SidebarPlaceholderPageProps) {
  const navigate = useNavigate();
  const { profile, resetDemoSession } = useAppState();

  return (
    <CreatorAppShell profile={profile} onSignOut={resetDemoSession}>
      <div className="mx-auto max-w-[1140px] px-4 py-8 sm:px-8">
        <h1 className="text-[28px] font-bold tracking-tight text-[#18171D]">{title}</h1>
        <p className="mt-1 text-[14px] text-[#686570]">{description}</p>

        <div className="mt-8 rounded-[16px] border border-[#E2E0E6] bg-[#FAFAFA] p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E2E0E6]">
            <Sparkles className="h-5 w-5 text-[#592EFF]" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-[17px] font-semibold text-[#18171D]">
            {title} workspace
          </h2>
          <p className="mx-auto mt-1.5 max-w-[460px] text-[13.5px] text-[#686570]">
            Detailed screens for {title} were not included in the 41 Figma frames. Your
            Bookings, Availability, AI Brand-Call Agent, and Website Builder flows are fully
            active.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Button
              type="button"
              variant="neutral"
              size="md"
              onClick={() => navigate('/dashboard/bookings')}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Go to Bookings</span>
            </Button>
          </div>
        </div>
      </div>
    </CreatorAppShell>
  );
}
