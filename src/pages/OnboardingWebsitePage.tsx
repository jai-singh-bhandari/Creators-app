import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Image as ImageIcon,
  Link2,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/hooks/useAppState';
import { cn } from '@/utils/cn';
import type { MicrositeFontFamily, MicrositeThemeColor } from '@/types/auth';

const THEME_SWATCHES: Array<{
  id: MicrositeThemeColor;
  label: string;
  hex: string;
}> = [
  { id: 'purple', label: 'Purple', hex: '#592EFF' },
  { id: 'charcoal', label: 'Charcoal', hex: '#000100' },
  { id: 'orange', label: 'Orange', hex: '#FF4D00' },
  { id: 'red', label: 'Red', hex: '#E9281F' },
];

const FONT_OPTIONS: MicrositeFontFamily[] = [
  'Geist',
  'Figtree',
  'DM Sans',
  'Urbanist',
];

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel'];

export function OnboardingWebsitePage() {
  const navigate = useNavigate();
  const { profile, setProfile } = useAppState();
  const [selectedColor, setSelectedColor] = useState<MicrositeThemeColor>(
    profile.themeColor
  );
  const [selectedFont, setSelectedFont] = useState<MicrositeFontFamily>(
    profile.fontFamily
  );
  const [previewFilter, setPreviewFilter] = useState<'All' | 'Members Only' | 'Public'>('All');
  const [saving, setSaving] = useState(false);

  const activeHex =
    THEME_SWATCHES.find((s) => s.id === selectedColor)?.hex ?? '#592EFF';

  const displayCreatorName =
    `${profile.firstName} ${profile.lastName}`.trim() || 'Maya Chen';

  const handleFinish = async (completed: boolean) => {
    setSaving(true);
    try {
      setProfile((prev) => ({
        ...prev,
        themeColor: selectedColor,
        fontFamily: selectedFont,
        websiteCompleted: completed,
      }));
      navigate('/dashboard/bookings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1334px]">
        {/* Centered Header */}
        <header className="text-center">
          <h1 className="text-[28px] font-bold tracking-tight text-[#18171D] sm:text-[32px]">
            Here&apos;s your website
          </h1>
          <p className="mt-2 text-[14.5px] text-[#686570]">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        {/* Two-Column Builder Split (800px Preview + 512px Controls, 24px gap) */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 xl:grid-cols-[800px_1fr]">
          {/* Left Column: Browser Preview Frame */}
          <div className="overflow-hidden rounded-[16px] border border-[#E2E0E6] bg-white shadow-figma-modal">
            {/* macOS Browser Chrome */}
            <div className="flex h-11 items-center gap-3 border-b border-[#E2E0E6] bg-[#FAFAFA] px-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9D9D9]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9D9D9]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9D9D9]" />
              </div>
              <div className="rounded-full bg-white px-3.5 py-1 text-[12px] text-[#686570] border border-[#E2E0E6]">
                creators.app/{profile.username || 'aanya'}
              </div>
            </div>

            {/* Live Microsite Preview Body */}
            <div
              style={{ fontFamily: `'${selectedFont}', sans-serif` }}
              className="bg-white p-4 sm:p-5"
            >
              {/* Mock Microsite Navbar */}
              <div className="flex items-center justify-between border-b border-[#F0EEEB] pb-3 text-[12px]">
                <div className="flex items-center gap-4 font-semibold text-[#18171D]">
                  <span className="border-b-2 border-[#18171D] pb-1">Home</span>
                  <span className="text-[#686570]">Exclusive</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-medium text-[#18171D]">Log In</span>
                  <span
                    style={{ backgroundColor: activeHex }}
                    className="rounded-[6px] px-3 py-1 font-semibold text-white"
                  >
                    Join
                  </span>
                  <Send className="h-3.5 w-3.5 text-[#686570]" aria-hidden="true" />
                </div>
              </div>

              {/* Preview 3-column microsite layout */}
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[190px_1fr_185px]">
                {/* Left Profile Sidebar */}
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-[12px] border border-[#E2E0E6] bg-white pb-3 text-center">
                    <div
                      className="h-24 w-full"
                      style={{
                        background: `linear-gradient(135deg, ${activeHex}28 0%, #F1F0EC 55%, #18171D22 100%)`,
                      }}
                    />
                    <div className="-mt-7 flex justify-center">
                      {profile.avatarUrl ? (
                        <img
                          src={profile.avatarUrl}
                          alt={displayCreatorName}
                          className="h-14 w-14 rounded-full border-2 border-white object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#18171D] text-[15px] font-bold text-white">
                          {profile.firstName?.[0] ?? 'A'}
                          {profile.lastName?.[0] ?? 'K'}
                        </div>
                      )}
                    </div>
                    <div className="mt-2 px-3">
                      <p className="inline-flex items-center gap-1 text-[13px] font-bold text-[#18171D]">
                        <span>{displayCreatorName}</span>
                        <BadgeCheck className="h-3.5 w-3.5 text-[#686570]" aria-hidden="true" />
                      </p>
                      <p className="mt-1 text-[10px] leading-snug text-[#686570]">
                        Wellness creator &amp; coach · slow living advocate. Sharing daily habits
                        <span className="font-semibold text-[#18171D]"> see more</span>
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                        <span
                          style={{ backgroundColor: activeHex }}
                          className="rounded-[6px] py-1.5 text-[10px] font-semibold text-white"
                        >
                          Send Enquiry
                        </span>
                        <span className="inline-flex items-center justify-center gap-0.5 rounded-[6px] border border-[#E2E0E6] py-1.5 text-[10px] font-medium text-[#18171D]">
                          Connect <ChevronDown className="h-2.5 w-2.5" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="rounded-[12px] border border-[#E2E0E6] p-2.5">
                    <p className="text-[10.5px] font-semibold text-[#18171D]">Highlights</p>
                    <div className="mt-2 grid grid-cols-5 gap-1 text-center">
                      {HIGHLIGHTS.map((h) => (
                        <div key={h}>
                          <div className="mx-auto h-6 w-6 rounded-[6px] bg-[#F1F0EC]" />
                          <span className="mt-0.5 block truncate text-[8.5px] text-[#686570]">
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Middle Feed */}
                <div>
                  <div className="flex items-center gap-1.5">
                    {(['All', 'Members Only', 'Public'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setPreviewFilter(tab)}
                        className={cn(
                          'rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors',
                          previewFilter === tab
                            ? 'bg-[#18171D] text-white'
                            : 'border border-[#E2E0E6] bg-white text-[#686570]'
                        )}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[11px] font-semibold text-[#18171D]">Recent</p>

                  {/* Pinned Post */}
                  <div className="mt-1.5 rounded-[10px] border border-[#E2E0E6] p-2.5">
                    <p className="text-[9.5px] text-[#686570]">Pinned · 1h ago</p>
                    <div className="mt-1.5 grid grid-cols-3 gap-1">
                      <div className="col-span-2 flex h-32 items-center justify-center rounded-[6px] bg-[#D9D9D9]">
                        <ImageIcon className="h-4 w-4 text-[#686570]" aria-hidden="true" />
                      </div>
                      <div className="grid grid-rows-2 gap-1">
                        <div className="flex items-center justify-center rounded-[6px] bg-[#D9D9D9]">
                          <ImageIcon className="h-3.5 w-3.5 text-[#686570]" aria-hidden="true" />
                        </div>
                        <div className="flex items-center justify-center rounded-[6px] bg-[#353241] text-[12px] font-semibold text-white">
                          +3
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-[10.5px] font-medium text-[#18171D]">
                      Sunday market haul + what&apos;s in my studio bag this week
                    </p>
                  </div>

                  {/* Text Post */}
                  <div className="mt-2.5 rounded-[10px] border border-[#E2E0E6] p-2.5">
                    <p className="text-[9.5px] text-[#686570]">2h ago</p>
                    <p className="mt-1 text-[10.5px] leading-snug text-[#18171D]">
                      Three things I wish someone told me before my first year of coaching:
                      consistency beats intensity, rest is part of the work...
                    </p>
                  </div>
                </div>

                {/* Right Rail inside Preview */}
                <div className="space-y-3">
                  {/* Upcoming Event Promo */}
                  <div
                    style={{
                      background: `linear-gradient(135deg, ${activeHex} 0%, #18171D 100%)`,
                    }}
                    className="rounded-[12px] p-3 text-white"
                  >
                    <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[8px] font-semibold tracking-wider uppercase">
                      • UPCOMING EVENT
                    </span>
                    <p className="mt-2 text-[11.5px] font-semibold leading-snug">
                      Live Q&amp;A: Building a Slow Morning Routine
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-white px-2.5 py-1 text-[9.5px] font-semibold text-[#18171D]">
                      Set Reminder
                    </span>
                  </div>

                  {/* Subscriptions */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#18171D]">
                        Subscriptions
                      </span>
                      <span className="inline-flex items-center text-[9.5px] text-[#686570]">
                        View all <ChevronRight className="h-2.5 w-2.5" />
                      </span>
                    </div>

                    <div className="mt-2 space-y-2">
                      {[
                        { name: 'Community', price: '₹199', desc: 'Community posts & Lives' },
                        { name: 'Inner Circle', price: '₹599', desc: 'Everything + 1:1 access' },
                      ].map((tier) => (
                        <div
                          key={tier.name}
                          className="rounded-[10px] bg-[#F1F0EC]/70 p-2.5"
                        >
                          <p className="text-[10.5px] font-semibold text-[#18171D]">
                            {tier.name}
                          </p>
                          <p className="text-[13px] font-bold text-[#18171D]">
                            {tier.price}{' '}
                            <span className="text-[9.5px] font-normal text-[#686570]">/mo</span>
                          </p>
                          <p className="mt-0.5 text-[9px] text-[#686570]">{tier.desc}</p>
                          <div
                            style={{ backgroundColor: activeHex }}
                            className="mt-2 rounded-[6px] py-1 text-center text-[10px] font-semibold text-white"
                          >
                            Subscribe
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Make it yours + Value Props */}
          <div className="space-y-5">
            <div className="rounded-[16px] border border-[#E2E0E6] bg-white p-6 shadow-xs">
              <h2 className="text-[20px] font-semibold text-[#18171D]">Make it yours</h2>
              <p className="mt-1 text-[13.5px] text-[#686570]">
                Pick a look for your site. You can change this anytime.
              </p>

              {/* Color Swatch Picker */}
              <div className="mt-6">
                <p className="text-[13.5px] font-medium text-[#686570]">Color</p>
                <div className="mt-3 flex flex-wrap items-center gap-5">
                  {THEME_SWATCHES.map((swatch) => {
                    const isSelected = selectedColor === swatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedColor(swatch.id)}
                        className="flex flex-col items-center gap-1.5"
                      >
                        <span
                          className={cn(
                            'inline-flex h-11 w-11 items-center justify-center rounded-full transition-all',
                            isSelected ? 'ring-2 ring-[#17171C] ring-offset-2' : ''
                          )}
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-[12px] text-[#686570]">{swatch.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Family Picker */}
              <div className="mt-6">
                <p className="text-[13.5px] font-medium text-[#686570]">Font</p>
                <div className="mt-2.5 space-y-2.5">
                  {FONT_OPTIONS.map((font) => {
                    const isSelected = selectedFont === font;
                    return (
                      <button
                        key={font}
                        type="button"
                        onClick={() => setSelectedFont(font)}
                        style={{ fontFamily: `'${font}', sans-serif` }}
                        className={cn(
                          'flex h-11 w-full items-center gap-3 rounded-[10px] border bg-[#F1F0EC] px-4 text-left text-[14px] text-[#18171D] transition-colors',
                          isSelected
                            ? 'border-[#17171C] font-semibold'
                            : 'border-[#E2E0E6] font-normal hover:border-[#18171D]/40'
                        )}
                      >
                        <span className="text-[14px] font-medium">Aa</span>
                        <span>{font}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Feature Highlights Card */}
            <div className="rounded-[16px] border border-[#E2E0E6] bg-white p-6">
              <ul className="space-y-4 text-[14px] text-[#353241]">
                <li className="flex items-center gap-3">
                  <ImageIcon className="h-[18px] w-[18px] shrink-0 text-[#686570]" aria-hidden="true" />
                  <span>Post exclusive content for your subscribers</span>
                </li>
                <li className="flex items-center gap-3">
                  <CreditCard className="h-[18px] w-[18px] shrink-0 text-[#686570]" aria-hidden="true" />
                  <span>Sell memberships &amp; one-off unlocks</span>
                </li>
                <li className="flex items-center gap-3">
                  <Link2 className="h-[18px] w-[18px] shrink-0 text-[#686570]" aria-hidden="true" />
                  <span>Replace every other bio link with this one</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button
            type="button"
            variant="brand"
            size="onboardingLg"
            isLoading={saving}
            onClick={() => handleFinish(true)}
            className="w-full px-6 whitespace-nowrap sm:w-auto sm:min-w-[264px]"
          >
            Complete Building the Website
          </Button>
          <Button
            type="button"
            variant="social"
            size="onboardingLg"
            disabled={saving}
            onClick={() => handleFinish(false)}
            className="w-full sm:w-[226px]"
          >
            Skip to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
