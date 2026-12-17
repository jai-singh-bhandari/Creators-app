import { useState } from 'react';
import { CreatorAppShell } from '@/components/layout/CreatorAppShell';
import { GlobalCallNotificationToast } from '@/features/booking/GlobalCallNotificationToast';
import { CallLobbyModal } from '@/features/booking/CallLobbyModal';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/hooks/useAppState';
import type { UpcomingCall } from '@/types/booking';

export function DashboardHomePage() {
  const {
    profile,
    upcomingCalls,
    activeCallAlertDismissed,
    setActiveCallAlertDismissed,
    resetDemoSession,
  } = useAppState();

  const [alertMode, setAlertMode] = useState<'upcoming' | 'live'>('upcoming');
  const [lobbyCall, setLobbyCall] = useState<UpcomingCall | null>(null);

  const nextCall = upcomingCalls[0] ?? null;
  const visibleAlertCall = !activeCallAlertDismissed && nextCall ? nextCall : null;

  return (
    <CreatorAppShell profile={profile} onSignOut={resetDemoSession}>
      <div className="mx-auto max-w-[1140px] px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[#18171D]">
              Good afternoon, {profile.firstName || 'Aanya'}
            </h1>
            <p className="mt-1 text-[14px] text-[#686570]">
              Here&apos;s what&apos;s happening with your page today.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setAlertMode('upcoming');
                setActiveCallAlertDismissed(false);
              }}
            >
              Preview T-10m alert
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setAlertMode('live');
                setActiveCallAlertDismissed(false);
              }}
            >
              Preview Live alert
            </Button>
          </div>
        </div>

        {/* Home Skeleton Cards matching C51 / C51b */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-[14px] border border-[#E2E0E6] bg-white p-5"
            >
              <div className="h-3 w-24 rounded-full bg-[#DEDAD2]" />
              <div className="mt-4 h-7 w-16 rounded-[6px] bg-[#E5E5E8]" />
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {[1, 2].map((col) => (
            <div
              key={col}
              className="h-[360px] rounded-[16px] border border-[#E2E0E6] bg-white p-6"
            >
              <div className="h-3 w-64 rounded-full bg-[#DEDAD2]" />
              <div className="mt-5 space-y-4">
                <div className="h-2.5 w-48 rounded-full bg-[#E5E5E8]" />
                <div className="h-2.5 w-full rounded-full bg-[#E5E5E8]" />
                <div className="h-2.5 w-48 rounded-full bg-[#E5E5E8]" />
                <div className="h-2.5 w-full rounded-full bg-[#E5E5E8]" />
                <div className="h-2.5 w-44 rounded-full bg-[#E5E5E8]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* C51 / C51b Global Call Alert */}
      <GlobalCallNotificationToast
        call={
          visibleAlertCall
            ? {
                ...visibleAlertCall,
                minutesUntilStart: alertMode === 'live' ? -1 : 10,
              }
            : null
        }
        mode={alertMode}
        onDismiss={() => setActiveCallAlertDismissed(true)}
        onSnooze={() => setActiveCallAlertDismissed(true)}
        onJoin={(call) => setLobbyCall(call)}
      />

      <CallLobbyModal call={lobbyCall} onClose={() => setLobbyCall(null)} />
    </CreatorAppShell>
  );
}
