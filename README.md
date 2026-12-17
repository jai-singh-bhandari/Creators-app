# PurpleMerit — Creators.app Frontend

Frontend implementation of the **Creators.app** Creator onboarding, microsite customization, and AI-assisted 1:1 call booking platform, built strictly from the audited 41 Figma frames documented in [FIGMA_ANALYSIS.md](./FIGMA_ANALYSIS.md).

## Tech Stack

- **React 19 + TypeScript 6 + Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with centralized CSS design tokens (`src/styles/tokens.css`)
- **React Router DOM v7** (`src/routes/AppRouter.tsx`)
- **React Hook Form + Zod** (`src/utils/validation.ts`)
- **Lucide React** icons + custom SVG brand marks (`src/assets/BrandIcons.tsx`)

## Project Structure

```text
src/
├── assets/                 # SVG brand marks (Google, Apple, Creators.app mark)
├── components/
│   ├── ui/                 # Core primitives (Button, Input, Checkbox)
│   ├── shared/             # EmailSummaryChip, InlineErrorMessage, ToastNotification, FloatingBookingLinkBar
│   └── layout/             # BlurredLandingBackdrop, AuthModalShell, DashboardModalShell, SlideOverDrawer, CreatorAppShell
├── features/
│   ├── auth/               # AuthModalFlow (3a–3f), OtpCodeInput, CircularImageCropper
│   ├── booking/            # BookingsIntroView (C0 alt), CopyHoursPopover, AddUnavailableDaysModal, RequestDetailDrawer, DeclineRequestModal, CallLobbyModal, GlobalCallNotificationToast
│   └── ai-assistant/       # AiAssistantModal (AI Brand-Call Agent config & Zomato/Lenskart summaries)
├── pages/                  # LandingPage, OnboardingWebsitePage, DashboardHomePage, BookingsPage, AvailabilityPage, SidebarPlaceholderPage
├── hooks/                  # AppStateProvider & useAppState
├── services/               # authService, profileService, bookingsService, aiAssistantService (mock services)
├── routes/                 # AppRouter
├── types/                  # auth.ts, booking.ts, ai.ts
├── utils/                  # cn.ts, validation.ts, timeSlots.ts, imageCrop.ts
└── styles/                 # tokens.css, index.css
```

## Setup & Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck
npm run typecheck

# Production build
npm run build

# Preview production build
npm run preview
```

## Implemented Flows & Demo Triggers

1. **Landing & Creator Auth (`/`, `/auth`)**:
   - `Get Started` or `Join as a Creator` opens the `3a` modal over the blurred landing backdrop.
   - **Existing email flow (`3b`)**: Enter `aanya@example.com` (enter `"wrongpass"` to preview `Incorrect password` error, or click `Forgot password?` for `3b-recovery-1` & `3b-recovery-2`).
   - **New email flow (`3c`)**: Enter any new email (e.g. `new.creator@example.com`); password requires `8+ characters with a letter, a number, and a symbol`.
   - **Phone & OTP flow (`3a` Phone -> `3e`)**: Switch to `Use Mobile Number`, enter `+91 98765 43210` (enter `000000` on OTP to preview `That code didn't match. Try again.`).
2. **Profile Completion (`/onboarding/profile`, `3f`)**:
   - Enforces required photo (`PNG/JPG under 5MB, >= 300×300px`), opens interactive circular image cropper, and validates usernames (`maya` / `taken` triggers `Username Taken` + suggestion pills).
3. **Website Customizer (`/onboarding/website`, `3g`)**:
   - Live browser preview with `Color` (`Purple #592EFF`, `Charcoal`, `Orange`, `Red`) and `Font` (`Geist`, `Figtree`, `DM Sans`, `Urbanist`) switching.
4. **Bookings & Availability (`/dashboard/bookings`, `/dashboard/bookings/availability`)**:
   - First-time intro (`C0 alt`) -> Availability configuration (`C5`, `C25` inline add hours with `In use` conflict prevention, `C26`/`C26b` smart `Copy` popover, `C27` `Add unavailable days` modal with `#FFF4E5` booked-call conflict detection).
   - Active Bookings (`Main`, `C23` 500px side drawer, `C36` decline modal, `C32` `#1A9E58` refund toast with `Undo`, `C48`/`C50` lobby/live join states, `C49` bulk cancel).
   - Click the `Next call` pill badge on the dark card to cycle `Waiting` (`Main`) -> `Join window open` (`C48`) -> `Live now` (`C50`).
5. **AI Brand-Call Agent & Global Alerts (`/dashboard`, `C51`/`C51b`)**:
   - Mock AI service (`src/services/aiAssistantService.ts`) validates AI-extracted brand call summaries (`Zomato`, `Lenskart`, and interactive simulation) with Zod and enforces `AI never takes a barter call`. No API keys are stored in the client.
   - On `/dashboard` (`Home`), preview `T-10m` (`C51`) and `Live` (`C51b`) floating call notifications.

## Testing

- **TypeScript & Build verification**:
  ```bash
  npm run typecheck && npm run build
  ```
- **End-to-End & Visual Verification**: Tested headless via Playwright across desktop (`1440×960`) and mobile (`390×844`) viewports verifying zero console/runtime errors across auth, onboarding, availability, bookings, decline/refund, AI summaries, and call notifications.

## Remaining Limitations & Unprovided Screens

- **Mocked Backend & AI Layer**: All auth, profile upload, booking mutations, and AI Brand-Call qualification summaries run against isolated mock services (`src/services/*`) rather than live backend/Gemini endpoints.
- **Unprovided Figma Frames**: Screens not present in the 41 provided Figma frames (`Set New Password` email target, `Past calls` history list, live WebRTC Video/Voice call room beyond the lobby modal, public `creator.link/*` Fan/Brand booking checkout, and secondary sidebar sections such as `Messages`, `Analytics`, `Brands & Work`, `DM Automation`, `Scheduling Posts`, `Wallet & Earnings`, `Learn & Earn`) have placeholder/modal stubs or clean informational routes so no dead buttons exist.
