# Reusable Component Inventory — PurpleMerit (Creators.app)

> **Status:** FINAL REUSABLE COMPONENT ARCHITECTURE — All 5 Batches (**41 PNG frames -> 19 consolidated logical views**)
> **Note:** Architecture synthesized strictly from Batches 1–5. No frontend code is generated until documentation approval.

---

## Component Catalog (All 5 Batches)

| Component Name | Category | Reused Across Screens | Props / Variants Observed | Missing / Unconfirmed Specs |
| :--- | :--- | :--- | :--- | :--- |
| **`AuthModalShell`** | Layout / Overlay | `3a`–`3f` (including Error & Recovery states) | Size variants: `md` (`560px` width for `3a`–`3e`, `3b-recovery-*`) & `sm` (`440px` width for `3f` + stacked crop/upload-failed modals); `blurredBackdrop`; optional `onBack` (`←`) | Close (`×`) button, Escape/backdrop dismiss behavior, mobile sheet layout |
| **`BlurredLandingBackdrop`** | Background / Wrapper | `3a`–`3f` | Renders blurred landing navbar (`Logo`, `Nav 1–4`, `Join as a Creator`) + `Hero` behind modal | Exact blur radius & overlay opacity |
| **`BrandAvatarPlaceholder`** | Media / Branding | `3a` (Email & Phone, Error) | Circular `~70px` placeholder above modal title | Final `Creators.app` logo asset |
| **`PrimaryActionButton`** | Action / Button | `3a`–`3f`, `3g`, `C0`–`C51` | Widths: `462×48` (`3a`–`3e`), `344×48` (`3f`), `264×64` (`3g`), compact/auto (`C*`); Variants: `neutral` (`#18171D`), `brand` (`#592EFF`), `disabled` (`#E5E5E8`), `blockedMuted` (`#8A8A94`) | `loading` spinner state, `hover` / `pressed` states |
| **`SecondaryActionButton`** | Action / Button | `Hero`, `3g`, `3f`, `C5`–`C51b` | Outlined `#FFFFFF` (`Hero`, `Decline`, `Cancel`, `Remind me in 5 min`, `Dismiss`), `#FAFAF8` (`3g` `Skip to Dashboard`), ghost text (`3f` `Cancel`) | Hover / focus states |
| **`SocialAuthButton`** | Action / OAuth | `3a` (Email, Error) | `462 × 42 px`, `#FAFAF8` fill; Variants: `google`, `apple` | `loading` / `disabled` / `hover` states; availability in Phone mode |
| **`LabeledTextField`** | Form Input | `3a` (Email & Phone), `3f` | `56 px` height (`462px` in `3a`, `173px` 2-col & `358px` full in `3f`); optional right inline icon-link (`Use Mobile Number` / `Use Email`); States: `empty`, `filled`, `error` (`#DB332E` border) | `focused`, `disabled`, positive availability feedback (`3f`) |
| **`InlineErrorMessage`** | Feedback / Form | `3a`, `3b`, `3c`, `3e`, `3f` (Username & Avatar errors) | `⚠` outline triangle icon + `#DB332E` message text; left-aligned under inputs/OTP or centered under avatar | Animation / aria-live announcement specs |
| **`UsernameSuggestionPills`** | Action / Form Assist | `3f — Error (Username Taken)` | `Try:` label + horizontal wrap of `#F4F4F7` rounded pills (`aanya.kapoor`, `aanya_k`, `itsaanya`) that auto-fill `Username` | Hover / selected states, mobile wrapping |
| **`EmailSummaryChip`** | Display / Navigation | `3b`, `3b-recovery-1`, `3b-recovery-2`, `3c` | `462 × 56 px`, `#F1F0EC` surface, displays email string left + `Edit` action right | Truncation behavior for very long email addresses |
| **`PasswordField`** | Form Input | `3b`, `3c` (Default, Filled, Error) | `462 × 56 px`, masked/plain input + right eye toggle icon, `error` border (`#DB332E`), optional `helperText` (`3c`) or `Forgot password?` link (`3b`) | Distinct `eye-off` icon when revealed, strength meter |
| **`OtpCodeInput`** | Form Input | `3e` (Default, Filled, Error) | 6-box horizontal array (`54 × 56 px` each, `27 px` gap); States: `empty`, `filled`, `error` (`#DB332E` border + digits) | `focused` cell highlight, paste/auto-focus rules |
| **`ResendTimerControl`** | Interactive Text | `3e`, `3b-recovery-2` | Countdown (`Didn't get a code? Resend in 00:30` in `3e`) or static resend link (`Didn't get it? Resend link` in `3b-recovery-2`) | Clickable `00:00` state (`3e`), resend cooldown/toast (`3b-recovery-2`) |
| **`AvatarUploadControl`** | Media / Upload | `3f` (`PRO-001`, `Filled`, `PRO-002`, `Upload Error`) | Empty circular user silhouette + `+` badge (`PRO-001`), `error` (`#DB332E` ring), or cropped avatar + `Replace Photo` link (`PRO-002`) | Drag-and-drop support, `<300×300px` validation error |
| **`CircularImageCropper`** | Media / Editor | `3f — Crop Photo (After Upload)` | `~376×376 px` square viewport with circular mask overlay + zoom slider (`small/large` image icons) + `Cancel` / `Save Photo` row | Min/max zoom bounds, keyboard accessibility |
| **`UploadFailurePlaceholder`** | Feedback / Media | `3f — Crop Photo (Upload Failed)` | `~376×376 px` `#F1F0EC` rounded square with centered `#FFFFFF` circular `⚠` badge + `Upload failed` label + `Cancel` / `Try Again` | Retry loading state |
| **`BrowserPreviewFrame`** | Preview Shell | `3g` | `800 px` wide macOS-style browser chrome with 3 dots + URL pill (`creators.app/<username>`) | Mobile/tablet preview toggle (none shown) |
| **`ColorSwatchPicker`** | Theme Control | `3g` | 4 circular swatches (`#592EFF`, `#000100`, `#FF4D00`, `#E9281F`) with outer `#17171C` ring on selected | Custom hex picker (not shown) |
| **`FontFamilyPicker`** | Theme Control | `3g` | Stacked `#F1F0EC` rows (`Aa` + font name: `Geist`, `Figtree`, `DM Sans`, `Urbanist`), `#17171C` border on selected | Font preview rendering performance |
| **`CreatorMicrositePreview`** | Composite Preview | `3g` | Renders `Home`/`Exclusive` nav, `ProfileSidebarCard`, `HighlightsStrip`, `FeedFilterTabs`, `PostCard`s, `UpcomingEventBanner`, `SubscriptionTierCard`s (`₹199/mo`, `₹599/mo`) | Interactive vs. static preview behavior; real vs. sample data binding |
| **`CreatorAppShell`** | Layout / Shell | `C0 (alt)`, `C5`, `C23`, `C25`–`C27`, `C32`, `C36`, `C48`–`C51b` | Fixed `265px` left sidebar (`#F5F6F9`), `WebsiteSwitcherCard` (`AK creators.app/aanya`), categorized nav (`OVERVIEW`, `MAIN`, `MORE`) with badge (`#E5484D`), bottom `UserAccountMenu` | Mobile drawer/collapse behavior; `Learn & Earn` visibility toggle |
| **`DashboardModalShell`** | Layout / Overlay | `C27`, `C36` | `560px` wide `#FFFFFF` modal with top-right `×` close button and `rgba(0,0,0,0.40)` dimmed scrim (no backdrop blur) | Keyboard focus trap, Escape handling |
| **`PromoHeroBanner`** | Marketing / Onboarding | `C0 (alt)` | `1094 × 404 px` `#18171D` card with eyebrow, H1, white pill CTA (`Set up bookings ↗`), concentric circle graphic & floating call-request card | Responsive stacking on smaller viewports |
| **`OnboardingChecklistCard`** | Onboarding / Progress | `C0 (alt)` | Header (`GET STARTED`, step count `0 of 2 done` progress bars) + 2-column step cards with `Optional` pill and CTA | `1 of 2` / `2 of 2` completed states, Step 2 AI CTA |
| **`WeeklyHoursEditor`** | Form / Scheduling | `C5`, `C25`, `C26`, `C26b`, `C27` | 7 day rows with checkbox, slot chips, `+` trigger, `Copy` trigger, and `#F5F6F9` bottom policy notice | Slot deletion (`×`) on existing saved chips |
| **`InlineTimeRangeEditor`** | Form / Scheduling | `C25` | Inline start/end time dropdowns + `#18171D` `✓` confirm & `×` cancel buttons; `TimeSlotDropdownMenu` disables conflicting ranges (`In use`) | Invalid range (`end <= start`) error state |
| **`CopyHoursPopover`** | Popover / Scheduling | `C26`, `C26b` | Anchored popover listing target days, `Turns it on` hint, `Same hours` disabled row state (`C26b`) + `#F1F0EC` summary notice, dynamic CTA (`Copy to 4 days` / `Copy to Saturday`) | Empty-selection (`0 days`) disabled state |
| **`UnavailableDaysCard`** | Card / Scheduling | `C5`, `C25`–`C27` | AI-agent exception note + saved date blocks (`OCT 15–18 Travelling`) with `×` remove + `Add unavailable days` button | Empty state when no blocked days exist |
| **`DateRangeCalendarPicker`** | Form / Calendar | `C27` | Month navigation (`< October 2026 >`), disabled past/blocked dates, selected range (`#18171D` endpoints + `#E5E5E8` middle), selected range summary pill | Single-day selection behavior |
| **`ConflictWarningBanner`** | Feedback / Warning | `C27` | `#FFF4E5` box with `#B06810` `⚠` icon, conflict count heading, impacted call list (`Voice`/`Video`), and cancellation guidance | Links to `Upcoming` calls view |
| **`BookingRulesCard`** | Form / Settings | `C5`, `C25`–`C27` | 3 inline `<select>` controls (`Break between calls`, `Notice before a booking`, `Book up to`) + `Reset to recommended` / `Reset` | Available dropdown option lists |
| **`BarterEligibilityCard`** | Info / AI Rule | `C5`, `C27` | Displays follower-tier eligibility (`under 10,000 Instagram followers`) & AI exclusion rule (*"AI never takes a barter call"*) | Ineligible (`>=10k`) variant, Instagram connection flow |
| **`FloatingBookingLinkBar`** | Utility / Floating | `C5`, `C25`–`C27` (embedded in `C36` rail) | Bottom-right floating pill (`Your booking page`, `creator.link/aisha`, `Copy`, `Open ↗`) or right-rail card (`C36` `Your booking link`) | Copied confirmation state (`Copied!`) |
| **`HeroSection` (Lo-Fi)** | Marketing Block | `Hero` (and blurred in `3a`–`3f`) | Eyebrow + 2-line H1 + 2-line subtitle + 2-button CTA pair + `1000 × 460 px` media placeholder | Final copy, images, responsive behavior |
| **`SlideOverDrawer`** | Overlay / Panel | `C23` | `500 px` wide full-height right drawer over `rgba(0,0,0,0.40)` scrim, `×` close, sticky footer (`Decline` + `Accept`) | Mobile full-screen sheet behavior |
| **`StatMetricCard`** | Analytics / KPI | `Main`, `C32`, `C48`–`C50` | Icon + metric label + bold counter (`1,000`) + green weekly delta (`+12 from last week`) | Real data wiring (all 4 cards currently show placeholder `1,000`) |
| **`SummaryKpiMiniCard`** | Analytics / KPI | `C32` | Compact right-rail metric (`Needs your response: 03`, `Upcoming this week: 05`, `Earned from calls · Oct: ₹24,300`) | Visibility rules (only shown in `C32`) |
| **`CallRequestCard`** | Bookings / List | `Main`, `C23`, `C32`, `C36`, `C48`–`C50` | Avatar, name, handle, booking history tag, call type/duration, price (`₹1,500`), `Respond in Xh` amber pill, date/time, competing-request badge, `View details ›`, `Decline`, `Accept` | Brand-request variant (`Brands` tab) |
| **`UpcomingCallRow`** | Bookings / List | `Main`, `C23`, `C32`, `C48`–`C50` | Date tile (`TODAY 5`, `WED 7`, `SAT 10`), avatar, caller, call metadata, status/CTA (`Starts in 2h 15m` / `Starts in 8 min` + `Join` / `• Live` + `Join now` / `Details`), `⋯` menu | Open `⋯` menu items, `Details` drawer |
| **`NextCallCountdownWidget`** | Bookings / Live | `Main`, `C32`, `C48`–`C50` | `#18171D` dark card with 3 states: `waiting` (`Opens at 3:50 PM` disabled), `joinOpen` (`in 8 min`, white `Join call`), `live` (`Started 2 min ago`, `#D94848` `Join now`) | Empty state when no upcoming calls exist |
| **`AiAgentSummaryBanner`** | AI / Dashboard | `Main`, `C32`, `C36`, `C48`–`C50` | Sparkle icon + AI call count & brand names (*"Your AI agent spoke with 2 brands — Zomato and Lenskart"*) + `View all ›` | Zero-calls state, AI summary detail route |
| **`SelectableChipGroup`** | Form / Radio | `C36` | Horizontal wrapping single-select pills (`I'm not available then` `#18171D` active vs. outlined) | Multi-select variant if needed |
| **`TextareaWithCounter`** | Form Input | `C36` | Multi-line input with bottom-right live character counter (`0 / 300`) | Max-length error state |
| **`DestructiveActionButton`** | Action / Button | `C23` (outlined), `C36`, `C49`, `C50`, `C51b` | `#D94848` solid (`Decline request`, `Cancel all upcoming calls`, `Join now`) or `#D94848` outlined (`Decline` in `C23`) | Loading / disabled states |
| **`ToastNotification`** | Feedback / Global | `C32` | Bottom-center `348 × 41 px` `#1A9E58` toast with checkmark, message, and underlined `Undo` action | Auto-dismiss timer, error toast variant |
| **`GlobalCallNotificationToast`** | Feedback / Live | `C51`, `C51b` | `~360 px` top-right floating card; `upcoming` (`STARTS IN 10 MIN`, `Remind me in 5 min`, `#18171D` `Open lobby`) & `live` (`● LIVE NOW`, `Dismiss`, `#D94848` `Join now`) | Stacking behavior if multiple alerts fire |

---

## Reusable Component Architecture (Layered Hierarchy)

```text
src/
├── design-tokens/          # Colors, typography (Geist/Figtree/DM Sans/Urbanist), spacing, radii, shadows
├── primitives/             # Button (Primary, Secondary, Destructive), Badge/Pill, Checkbox, Avatar, Toast
├── forms/                  # LabeledTextField, PasswordField, OtpCodeInput, SelectableChipGroup, TextareaWithCounter, DateRangeCalendarPicker
├── overlays/               # AuthModalShell (440/560px), DashboardModalShell (560px), SlideOverDrawer (500px), Popover
├── shells/                 # BlurredLandingBackdrop, CreatorAppShell (265px Sidebar + Main), BrowserPreviewFrame
└── features/
    ├── auth/               # Email/Phone Entry, Password Login/Signup, Recovery, OTP, Profile Completion + Cropper
    ├── microsite-builder/  # ColorSwatchPicker, FontFamilyPicker, CreatorMicrositePreview
    └── bookings/           # PromoHeroBanner, Availability (WeeklyHours, CopyHours, UnavailableDays, Rules, Barter),
                            # CallRequestCard, UpcomingCallRow, NextCallCountdownWidget, AiAgentSummaryBanner, GlobalCallToast
```

---

## Duplicate / State-Pair Consolidation
Across Batches 1–5 (**41 frames total -> 19 consolidated logical views** across Default, Active, Error, Drawer, Popover, Modal, and Live Call states):
1. `3a — Sign In or Sign Up (Creator)` (`ACC-001` + `Filled (Active)` + `Error (Invalid Email)`) -> **1 screen**, email mode.
2. `3a — Sign In or Sign Up via Phone (Creator)` (`ACC-001a` + `Filled (Active)`) -> **1 screen**, phone mode.
3. `3b — Continue with Email (Existing Account)` (`ACC-001` + `Filled (Active)` + `Error (Incorrect Password)`) -> **1 screen**, login password step.
4. `3b-recovery-1 — Reset Password (Request)` (`ACC-006`) -> **1 screen**, password reset request.
5. `3b-recovery-2 — Check Your Inbox` (`ACC-006`) -> **1 screen**, reset email sent confirmation.
6. `3c — Continue with Email (New Account)` (`ACC-001` + `Filled (Active)` + `Error (Weak Password)`) -> **1 screen**, signup password step.
7. `3e — OTP Verification` (`ACC-004` + `Filled (Active)` + `Error (Incorrect Code)`) -> **1 screen**, 6-digit OTP step.
8. `3f — Profile Completion (Creator)` (`PRO-001` + `Filled (Active)` + `PRO-002` + `Error (Username Taken)` + `Upload Error (Invalid File)` + `Upload Error (Invalid File)-1`) -> **1 screen** across 6 states.
9. `3f — Profile Completion (Creator) — Crop Photo` (`After Upload` + `Upload Failed`) -> **1 sub-modal** across 2 states.
10. `3g — Your Website (Preview + Customize) — New` -> **1 full-page onboarding view**.
11. `Hero` -> **1 landing section**.
12. `C0 (alt) — Bookings_ First-time intro (Hero + Get started)` -> **1 dashboard onboarding view**.
13. `C5 — Calls_ Availability & pricing · Availability tab` (`C5` + `C25` inline edit) -> **1 configuration page**.
14. `C26` / `C26b — Availability_ Copy hours (Popover)` -> **1 anchored popover** across 2 states.
15. `C27 — Availability_ Add unavailable days (Modal)` -> **1 modal dialog**.
16. `Main` / `C32` / `C48` / `C49` / `C50` — Bookings Operations Dashboard -> **1 primary workspace** across 5 live/operational states (default, post-decline + toast, 10-min lobby open, bulk cancel / more, live join).
17. `C23 — Calls_ View details · Fan request (Side panel)` -> **1 slide-over detail drawer**.
18. `C36 — Calls_ Decline · Fan (Modal)` -> **1 decline confirmation modal**.
19. `C51` / `C51b — Any page_ Call notification` -> **1 global floating notification component** across 2 time states (`T-10 min` & `Live now`).
