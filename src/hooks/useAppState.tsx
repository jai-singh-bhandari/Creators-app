import React, { createContext, useContext, useState } from 'react';
import type { CreatorProfile } from '@/types/auth';
import type { AvailabilitySettings, CallRequest, UpcomingCall } from '@/types/booking';
import type { AiAgentConfig, AiBrandCallSummary } from '@/types/ai';
import {
  INITIAL_AVAILABILITY,
  INITIAL_REQUESTS,
  INITIAL_UPCOMING_CALLS,
} from '@/services/bookingsService';
import {
  DEFAULT_AI_AGENT_CONFIG,
  INITIAL_AI_BRAND_SUMMARIES,
} from '@/services/aiAssistantService';

interface AppStateContextValue {
  profile: CreatorProfile;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile>>;
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  availability: AvailabilitySettings;
  setAvailability: React.Dispatch<React.SetStateAction<AvailabilitySettings>>;
  requests: CallRequest[];
  setRequests: React.Dispatch<React.SetStateAction<CallRequest[]>>;
  upcomingCalls: UpcomingCall[];
  setUpcomingCalls: React.Dispatch<React.SetStateAction<UpcomingCall[]>>;
  aiConfig: AiAgentConfig;
  setAiConfig: React.Dispatch<React.SetStateAction<AiAgentConfig>>;
  aiSummaries: AiBrandCallSummary[];
  setAiSummaries: React.Dispatch<React.SetStateAction<AiBrandCallSummary[]>>;
  activeCallAlertDismissed: boolean;
  setActiveCallAlertDismissed: React.Dispatch<React.SetStateAction<boolean>>;
  resetDemoSession: () => void;
}

const DEFAULT_PROFILE: CreatorProfile = {
  id: 'creator-1',
  email: 'aanya@example.com',
  firstName: 'Aanya',
  lastName: 'Kapoor',
  username: 'aanya',
  avatarUrl: '',
  themeColor: 'purple',
  fontFamily: 'Geist',
  websiteCompleted: false,
  bookingsSetupCompleted: false,
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<CreatorProfile>(DEFAULT_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [availability, setAvailability] = useState<AvailabilitySettings>(INITIAL_AVAILABILITY);
  const [requests, setRequests] = useState<CallRequest[]>(INITIAL_REQUESTS);
  const [upcomingCalls, setUpcomingCalls] = useState<UpcomingCall[]>(INITIAL_UPCOMING_CALLS);
  const [aiConfig, setAiConfig] = useState<AiAgentConfig>(DEFAULT_AI_AGENT_CONFIG);
  const [aiSummaries, setAiSummaries] = useState<AiBrandCallSummary[]>(
    INITIAL_AI_BRAND_SUMMARIES
  );
  const [activeCallAlertDismissed, setActiveCallAlertDismissed] = useState<boolean>(false);

  const resetDemoSession = () => {
    setIsAuthenticated(false);
    setProfile(DEFAULT_PROFILE);
    setAvailability(INITIAL_AVAILABILITY);
    setRequests(INITIAL_REQUESTS);
    setUpcomingCalls(INITIAL_UPCOMING_CALLS);
    setAiConfig(DEFAULT_AI_AGENT_CONFIG);
    setAiSummaries(INITIAL_AI_BRAND_SUMMARIES);
    setActiveCallAlertDismissed(false);
  };

  return (
    <AppStateContext.Provider
      value={{
        profile,
        setProfile,
        isAuthenticated,
        setIsAuthenticated,
        availability,
        setAvailability,
        requests,
        setRequests,
        upcomingCalls,
        setUpcomingCalls,
        aiConfig,
        setAiConfig,
        aiSummaries,
        setAiSummaries,
        activeCallAlertDismissed,
        setActiveCallAlertDismissed,
        resetDemoSession,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
