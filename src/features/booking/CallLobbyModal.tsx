import { useState } from 'react';
import { Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { DashboardModalShell } from '@/components/layout/DashboardModalShell';
import { Button } from '@/components/ui/Button';
import type { UpcomingCall } from '@/types/booking';

interface CallLobbyModalProps {
  call: UpcomingCall | null;
  onClose: () => void;
}

export function CallLobbyModal({ call, onClose }: CallLobbyModalProps) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [joined, setJoined] = useState(false);

  if (!call) return null;

  const isLive = call.minutesUntilStart <= 0;

  return (
    <DashboardModalShell
      open={Boolean(call)}
      onClose={() => {
        setJoined(false);
        onClose();
      }}
      title={joined ? `In call with ${call.callerName}` : 'Call Lobby'}
      subtitle={`${call.callType} · ${call.durationMinutes} min · ${call.dateDisplay} ${call.startTimeLabel}`}
    >
      <div className="flex h-[220px] flex-col items-center justify-center rounded-[14px] bg-[#18171D] text-white">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-[18px] font-semibold">
          {call.initials}
        </span>
        <p className="mt-3 text-[14.5px] font-medium">
          {joined
            ? `Connected with ${call.callerName}`
            : isLive
            ? `${call.callerName.split(' ')[0]} is waiting in the room`
            : 'Check your camera and mic before joining'}
        </p>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMicOn((m) => !m)}
            aria-label={micOn ? 'Mute mic' : 'Unmute mic'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
          >
            {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4 text-[#E5484D]" />}
          </button>
          <button
            type="button"
            onClick={() => setCamOn((c) => !c)}
            aria-label={camOn ? 'Turn off camera' : 'Turn on camera'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
          >
            {camOn ? (
              <Video className="h-4 w-4" />
            ) : (
              <VideoOff className="h-4 w-4 text-[#E5484D]" />
            )}
          </button>
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2.5">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={() => {
            setJoined(false);
            onClose();
          }}
        >
          {joined ? 'Leave call' : 'Close'}
        </Button>
        {!joined && (
          <Button
            type="button"
            variant={isLive ? 'destructive' : 'neutral'}
            size="md"
            onClick={() => setJoined(true)}
          >
            {isLive ? 'Join now' : 'Enter room'}
          </Button>
        )}
      </div>
    </DashboardModalShell>
  );
}
