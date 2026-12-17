import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  Calendar,
  MessageSquare,
  BarChart2,
  Handshake,
  Zap,
  Image as ImageIcon,
  Wallet,
  BookOpen,
  ChevronRight,
  ChevronsUpDown,
  Menu,
  X,
} from 'lucide-react';
import { CreatorsBrandMark } from '@/assets/BrandIcons';
import { cn } from '@/utils/cn';
import type { CreatorProfile } from '@/types/auth';

interface CreatorAppShellProps {
  profile: CreatorProfile;
  onSignOut?: () => void;
  children: React.ReactNode;
}

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  activeMatch?: (pathname: string) => boolean;
}

export function CreatorAppShell({
  profile,
  onSignOut,
  children,
}: CreatorAppShellProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const initials = `${profile.firstName[0] ?? 'A'}${profile.lastName[0] ?? 'K'}`.toUpperCase();
  const displayName = `${profile.firstName} ${profile.lastName}`.trim() || 'Aanya Kapoor';
  const emailDisplay = profile.email || `${profile.username}@creators.app`;

  const overviewItems: NavItem[] = [
    {
      label: 'Home',
      to: '/dashboard',
      icon: Home,
      activeMatch: (p) => p === '/dashboard',
    },
    {
      label: 'Bookings',
      to: '/dashboard/bookings',
      icon: Calendar,
      activeMatch: (p) => p.startsWith('/dashboard/bookings'),
    },
    { label: 'Messages', to: '/dashboard/messages', icon: MessageSquare },
    { label: 'Analytics', to: '/dashboard/analytics', icon: BarChart2 },
  ];

  const mainItems: NavItem[] = [
    {
      label: 'Brands & Work',
      to: '/dashboard/brands',
      icon: Handshake,
      badge: 3,
    },
    { label: 'DM Automation', to: '/dashboard/dm-automation', icon: Zap },
    { label: 'Scheduling Posts', to: '/dashboard/scheduling', icon: ImageIcon },
  ];

  const moreItems: NavItem[] = [
    { label: 'Wallet & Earnings', to: '/dashboard/wallet', icon: Wallet },
    { label: 'Learn & Earn', to: '/dashboard/learn', icon: BookOpen },
  ];

  const renderNavSection = (title: string, items: NavItem[]) => (
    <div className="mt-5">
      <p className="px-2.5 text-[11px] font-semibold tracking-[0.06em] text-[#686570] uppercase">
        {title}
      </p>
      <ul className="mt-1.5 space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.activeMatch
            ? item.activeMatch(pathname)
            : pathname === item.to;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[14px] transition-colors',
                  isActive
                    ? 'border border-[#E2E0E6] bg-white font-semibold text-[#18171D] shadow-2xs'
                    : 'font-medium text-[#353241] hover:bg-white/60'
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-[17px] w-[17px] text-[#686570]" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E5484D] px-1.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#F5F6F9] px-4 py-5">
      <div>
        {/* Brand Header */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 px-1 text-[16px] font-bold tracking-tight text-[#18171D]"
        >
          <CreatorsBrandMark className="h-6 w-6" />
          <span>Creators.app</span>
        </Link>

        {/* YOUR WEBSITE card */}
        <div className="mt-6">
          <p className="px-1 text-[11px] font-semibold tracking-[0.06em] text-[#686570] uppercase">
            YOUR WEBSITE
          </p>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/onboarding/website');
            }}
            className="mt-2 flex w-full items-center justify-between rounded-[12px] border border-[#E2E0E6] bg-white px-3 py-2.5 text-left transition-colors hover:border-[#18171D]/30"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={displayName}
                  className="h-7 w-7 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#18171D] text-[11px] font-semibold text-white">
                  {initials}
                </span>
              )}
              <span className="truncate text-[13px] font-medium text-[#18171D]">
                creators.app/{profile.username}
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#686570]" aria-hidden="true" />
          </button>
        </div>

        {/* Categorized Navigation */}
        {renderNavSection('OVERVIEW', overviewItems)}
        {renderNavSection('MAIN', mainItems)}
        {renderNavSection('MORE', moreItems)}
      </div>

      {/* Bottom Profile Switcher */}
      <div className="relative mt-6">
        {accountMenuOpen && (
          <div className="absolute bottom-full left-0 mb-2 w-full rounded-[12px] border border-[#E2E0E6] bg-white p-1.5 shadow-figma-popover">
            <button
              type="button"
              onClick={() => {
                setAccountMenuOpen(false);
                navigate('/onboarding/website');
              }}
              className="w-full rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[#18171D] hover:bg-[#F5F6F9]"
            >
              Customize Website
            </button>
            <button
              type="button"
              onClick={() => {
                setAccountMenuOpen(false);
                onSignOut?.();
                navigate('/');
              }}
              className="w-full rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[#D94848] hover:bg-[#FBE8E8]/50"
            >
              Sign out
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => setAccountMenuOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-[12px] border border-[#E2E0E6] bg-white px-3 py-2.5 text-left transition-colors hover:border-[#18171D]/30"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#18171D] text-[11px] font-semibold text-white">
              {initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-[#18171D]">
                {displayName}
              </span>
              <span className="block truncate text-[11.5px] text-[#686570]">
                {emailDisplay}
              </span>
            </span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-[#686570]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* Desktop Fixed 265px Sidebar */}
      <aside className="hidden w-[265px] shrink-0 border-r border-[#E2E0E6] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Mobile Top Header */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E2E0E6] bg-[#F5F6F9] px-4 lg:hidden">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-[15px] font-bold text-[#18171D]"
          >
            <CreatorsBrandMark className="h-5 w-5" />
            <span>Creators.app</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E0E6] bg-white text-[#18171D]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {/* Mobile Drawer Overlay */}
        {mobileMenuOpen && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileMenuOpen(false);
            }}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          >
            <div className="h-full w-[265px] border-r border-[#E2E0E6] bg-[#F5F6F9]">
              {sidebarContent}
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 bg-white">{children}</main>
      </div>
    </div>
  );
}
