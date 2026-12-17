import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LandingPage } from '@/pages/LandingPage';
import { AuthModalFlow } from '@/features/auth/AuthModalFlow';
import { OnboardingWebsitePage } from '@/pages/OnboardingWebsitePage';
import { DashboardHomePage } from '@/pages/DashboardHomePage';
import { BookingsPage } from '@/pages/BookingsPage';
import { AvailabilityPage } from '@/pages/AvailabilityPage';
import { SidebarPlaceholderPage } from '@/pages/SidebarPlaceholderPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthModalFlow initialStep="entry-email" />} />
        <Route
          path="/onboarding/profile"
          element={<AuthModalFlow initialStep="profile-complete" />}
        />
        <Route path="/onboarding/website" element={<OnboardingWebsitePage />} />
        <Route path="/dashboard" element={<DashboardHomePage />} />
        <Route path="/dashboard/bookings" element={<BookingsPage />} />
        <Route path="/dashboard/bookings/availability" element={<AvailabilityPage />} />

        {/* Sidebar navigation routes */}
        <Route
          path="/dashboard/messages"
          element={
            <SidebarPlaceholderPage
              title="Messages"
              description="Direct messages with fans and brand partners."
            />
          }
        />
        <Route
          path="/dashboard/analytics"
          element={
            <SidebarPlaceholderPage
              title="Analytics"
              description="Audience growth, microsite traffic, and conversion insights."
            />
          }
        />
        <Route
          path="/dashboard/brands"
          element={
            <SidebarPlaceholderPage
              title="Brands & Work"
              description="Active brand collaboration enquiries and deliverables."
            />
          }
        />
        <Route
          path="/dashboard/dm-automation"
          element={
            <SidebarPlaceholderPage
              title="DM Automation"
              description="Automated Instagram DM triggers and reply workflows."
            />
          }
        />
        <Route
          path="/dashboard/scheduling"
          element={
            <SidebarPlaceholderPage
              title="Scheduling Posts"
              description="Plan and schedule upcoming microsite and social posts."
            />
          }
        />
        <Route
          path="/dashboard/wallet"
          element={
            <SidebarPlaceholderPage
              title="Wallet & Earnings"
              description="Payouts, call earnings, and subscription revenue."
            />
          }
        />
        <Route
          path="/dashboard/learn"
          element={
            <SidebarPlaceholderPage
              title="Learn & Earn"
              description="Creator playbooks, monetization guides, and referral rewards."
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
