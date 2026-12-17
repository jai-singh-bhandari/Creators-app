# Frontend Implementation Plan — PurpleMerit (Creators.app)

> **Status:** FINAL CONSOLIDATED FRONTEND IMPLEMENTATION PLAN — All 5 Batches (**41 PNG frames**)
> **Approval Gate:** **Do NOT start coding until the user explicitly approves this final documentation and resolves open blockers below.**

---

## Batch Progress Tracker

| Batch | Status | Screens Covered |
| :--- | :--- | :--- |
| **Batch 1** | **Completed** | `Hero` + `3a` (Email & Phone), `3b`, `3c`, `3e` (11 PNGs) |
| **Batch 2** | **Completed** | `3b-recovery-1`, `3b-recovery-2`, `3f` (×4), `3g` (7 PNGs) |
| **Batch 3** | **Completed** | `3a`–`3f` Validation, Error & Upload Failure States (8 PNGs) |
| **Batch 4** | **Completed** | `C0 (alt)`, `C5`, `C25`, `C26`, `C26b`, `C27` (6 PNGs) |
| **Batch 5** | **Completed** | `Main`, `C23`, `C32`, `C36`, `C48`, `C49`, `C50`, `C51`, `C51b` (9 PNGs) |

---

## Prioritized Frontend Implementation Plan

### Phase 0 (P0) — Design Tokens, Core Primitives & App Shells
1. **Design Token Layer:** Implement neutral, brand (`#592EFF`), error (`#DB332E`), destructive/live (`#D94848`), success (`#1A9E58`), and warning (`#FFF4E5` / `#B06810`) CSS variables + font loading (`Geist`, `Figtree`, `DM Sans`, `Urbanist`).
2. **Core UI Primitives:** `PrimaryActionButton`, `SecondaryActionButton`, `DestructiveActionButton`, `LabeledTextField`, `InlineErrorMessage`, `ToastNotification`, `AuthModalShell` (`440px`/`560px`), `DashboardModalShell` (`560px`), `SlideOverDrawer` (`500px`).
3. **App Shells:** `BlurredLandingBackdrop` + `CreatorAppShell` (`265px` `#F5F6F9` sidebar, microsite switcher, badge support, account menu).

### Phase 1 (P1) — Creator Authentication, Recovery & Profile Onboarding
1. **Unified Auth Modal State Machine (`3a`–`3e`, `3b-recovery-*`):**
   - Email/Phone entry toggle (`3a`), email existence lookup branching into Login (`3b`) vs. Signup (`3c`), password reset request/inbox (`3b-recovery-1`/`2`), OAuth (`Google`/`Apple`), and 6-digit SMS OTP with 30s cooldown (`3e`).
   - Full `#DB332E` validation & error handling (`Invalid Email`, `Incorrect Password`, `Weak Password` rules, `Incorrect Code`).
2. **Profile Completion & Image Cropper (`3f`):**
   - `First Name`, `Last Name`, `Username` live `creators.app/<username>` slug check + `UsernameSuggestionPills` (`aanya.kapoor`, `aanya_k`, `itsaanya`).
   - Mandatory avatar upload (`PNG/JPG <5MB, >=300×300px`), interactive `CircularImageCropper` with zoom slider, and retryable `UploadFailurePlaceholder`.

### Phase 2 (P2) — Creator Website Preview & Theme Customizer (`3g`)
1. Implement `BrowserPreviewFrame` + reactive `CreatorMicrositePreview` bound to `ColorSwatchPicker` (`#592EFF`, `#000100`, `#FF4D00`, `#E9281F`) and `FontFamilyPicker` (`Geist`, `Figtree`, `DM Sans`, `Urbanist`), with `Complete Building the Website` and `Skip to Dashboard` actions.

### Phase 3 (P3) — Bookings Intro, Availability Engine & Request Operations (`C0`–`C36`)
1. **Bookings Intro (`C0 (alt)`):** First-time hero + 2-step `Get Started` checklist (`Set your hours & prices` + `Optional` AI Brand-Call setup).
2. **Availability Configuration (`C5`, `C25`, `C26`, `C26b`, `C27`):**
   - Timezone selector, weekly recurring hours matrix, inline 30-min slot editor (`In use` conflict disabling), smart `CopyHoursPopover` (`Same hours` detection), `DateRangeCalendarPicker` modal with `#FFF4E5` booked-call conflict warnings, `BookingRulesCard`, `BarterEligibilityCard`, and `FloatingBookingLinkBar`.
3. **Bookings Operations (`Main`, `C23`, `C36`, `C32`):**
   - KPI summary cards, `Brands | Fans` toggle, `NEEDS YOUR RESPONSE` cards (with expiry countdown & competing-slot indicator), `500px` `SlideOverDrawer` (`C23`), `560px` `Decline` modal with reason chips + `0/300` note + booking-link re-invite + auto-refund notice (`C36`), and `#1A9E58` `Undo` refund toast (`C32`).

### Phase 4 (P4) — Real-Time Call Join Lifecycle & Global Alerts (`C48`–`C51b`)
1. Implement time-driven countdown state machine across `NextCallCountdownWidget`, `UpcomingCallRow`, and `GlobalCallNotificationToast`:
   - `> 10 min`: Disabled `Opens at <time>` (`Main`).
   - `T-10 min` (`C48` / `C51`): Green `Starts in X min` pill, white `Join call` / `Open lobby` CTA, and 5-min snooze (`Remind me in 5 min`).
   - `Live` (`C50` / `C51b`): `#D94848` `● Live` / `● LIVE NOW` + red `Join now` CTA.
2. Add `Cancel all upcoming calls` (`C49`) & per-row `⋯` menu handlers (pending missing confirmation modal specs).

### Phase 5 (P5) — AI Brand-Call Agent & Unprovided Screens (Pending Missing Specs)
- Implement AI Brand-Call Agent voice/persona setup (`C0 (alt)` Step 2), AI call summary viewer (`Main` `View all ›` for Zomato/Lenskart), Pricing tab, Call Lobby/Room, `Set New Password`, and Fan/Brand public booking flow (`creator.link/*`) once missing designs/API contracts are supplied.

### 5. Backend & API Integrations (Inferred — Confirm Contracts)
- **Auth & Recovery (`3a`–`3e`, `3b-recovery-*`):** Email existence lookup (`3a`), password login/signup (`3b`/`3c`), password reset email request/resend (`3b-recovery-*`), SMS OTP dispatch/verify (`3a` Phone/`3e`), Google & Apple OAuth (`3a`).
- **Profile & Theme Persistence (`3f`, `3g`):** Username uniqueness check + suggestions (`3f`), cropped avatar upload (`PNG/JPG <5MB, >=300×300px`), profile creation, and microsite theme (`color`, `font`) persistence.
- **Availability & Scheduling (`C5`–`C27`):** Timezone & weekly recurring hours CRUD, conflict-checked slot validation, unavailable date-range blocking (with booked-call conflict lookup), booking rules (`break`, `leadNotice`, `horizon`), and Instagram follower-count barter eligibility check.
- **Bookings Operations, Refunds & Live Call Events (`Main`, `C23`, `C32`, `C36`, `C48`–`C51b`):** Fetch KPIs, pending fan/brand requests & upcoming calls; accept booking (atomic slot lock + reject competing request); decline booking (reason, optional note, booking-link re-invite, automatic payment refund + temporary undo window); bulk cancel upcoming calls; real-time WebSocket/timer triggers for `T-10 min` lobby alerts (`C48`/`C51`) and `Live now` call start (`C50`/`C51b`).

---

## Prioritized Implementation Checklist (Pre-Coding Blueprint — Completed)

- [x] **P0.1** Configure design tokens (`#FAFAFA`, `#FFFFFF`, `#F5F6F9`, `#F1F0EC`, `#18171D`, `#592EFF`, `#DB332E`, `#D94848`, `#E5484D`, `#1A9E58`, `#FFF4E5`/`#B06810`, `#EAFAF0`/`#2E9260`) & load `Geist`, `Figtree`, `DM Sans`, `Urbanist`.
- [x] **P0.2** Build primitive UI library (`PrimaryActionButton`, `SecondaryActionButton`, `DestructiveActionButton`, `LabeledTextField`, `InlineErrorMessage`, `ToastNotification`, `AuthModalShell`, `DashboardModalShell`, `SlideOverDrawer`).
- [x] **P0.3** Build `BlurredLandingBackdrop` and `CreatorAppShell` (`265px` sidebar, switcher, nav badges, account switcher).
- [x] **P1.1** Implement Auth & Recovery modal state machine (`3a` Email/Phone, `3b` Login, `3b-recovery-1`/`2`, `3c` Signup, `3e` 6-digit OTP + `00:30` resend, OAuth) with full `#DB332E` validation.
- [x] **P1.2** Implement `3f` Profile Completion (`First Name`, `Last Name`, `Username` live slug + `UsernameSuggestionPills`) & mandatory `CircularImageCropper` (`PNG/JPG <5MB, >=300×300px`, retryable upload failure).
- [x] **P2.1** Implement `3g` Website Preview & Theme Customizer (`BrowserPreviewFrame`, `ColorSwatchPicker`, `FontFamilyPicker`, `CreatorMicrositePreview`).
- [x] **P3.1** Build `C0 (alt)` Bookings First-Time Intro & 2-step `Get Started` checklist.
- [x] **P3.2** Build Availability Manager (`C5`, `C25` inline 30-min editor with `In use` lock, `C26`/`C26b` `CopyHoursPopover`, `C27` `DateRangeCalendarPicker` + `#FFF4E5` conflict warnings, `BookingRulesCard`, `BarterEligibilityCard`).
- [x] **P3.3** Build Bookings Operations (`Main` KPIs, `Brands | Fans` toggle, `CallRequestCard`, `C23` 500px `SlideOverDrawer`, `C36` `Decline` modal, `C32` `#1A9E58` refund + `Undo` toast).
- [x] **P4.1** Implement time-driven Call Join Lifecycle (`NextCallCountdownWidget`, `UpcomingCallRow` `T-10 min` & `Live` states, `C51`/`C51b` `GlobalCallNotificationToast` with 5-min snooze, `C49` bulk cancel).
- [x] **P5.1** Implement AI Brand-Call Agent (`AiAssistantModal` for `C0 (alt)` Step 2 & `Main` `View all ›`, validated Zomato/Lenskart summaries & simulator), `Pricing` tab, Call Lobby modal, and clean sidebar/route stubs for unprovided Figma frames.

### Complete AI Functionalities Required (Consolidated Across Batches 1–5)
1. **AI Voice Agent for Brand Qualification Calls (`C0 (alt)`):**
   - Speaks in the Creator's cloned/configured voice during inbound brand discovery calls.
   - Extracts structured qualification fields: **brand budget** and **campaign timeline**.
   - Delivers post-call summaries to the Creator.
2. **AI Brand-Call Activity Summary & Inbox (`Main`, `C32`, `C48`–`C50`):**
   - Live dashboard banner (*"Your AI agent spoke with 2 brands — Zomato and Lenskart · View all ›"*) linking to AI call transcripts/summaries *(detail screen unprovided)*.
3. **AI Scheduling & Business-Rule Guardrails (`C5`–`C27`):**
   - Inherits the Creator's weekly recurring hours while enabled (`C5`).
   - **Override Rule:** Continues answering brand calls on Creator-marked `Unavailable days` (`C5`).
   - **Barter Exclusion Rule:** Explicitly **never** handles barter collaboration calls (`<10k` Instagram followers), routing those strictly to the Creator (`C5`).
4. **Sidebar AI-Adjacent Feature Flagged (UI Only, Unprovided):**
   - `DM Automation` appears in the persistent sidebar (`MAIN` section), though no screens were provided in Batches 1–5.

---

## Unresolved Questions & Blockers Log (Final Consolidated)

| ID | Category | Question / Ambiguity | Impacted Screens | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Q-01** | Missing Screens | Frames `1*`, `2*`, `3d`, `Set New Password`, `C1`–`C4`, `C6`–`C22`, `C24`, `C28`–`C31`, `C33`–`C35`, `C37`–`C47`, `Pricing` tab, AI summaries, Call Lobby/Room, and `creator.link/*` Fan/Brand booking pages were not included in the 41 frames. Will they be designed later or mocked? | End-to-End Flow | **Open (Blocker for P5)** |
| **Q-02** | User Roles | Platform is Creator + Fan/Brand, with only Creator screens provided in Batches 1–5. Should Fan/Brand booking screens be scoped out of this sprint? | `3a`, `3f`, `3g`, `C*` | **Open** |
| **Q-03** | Modal UX | Can `3a`–`3f` modals (no `×`) be dismissed via backdrop click / `Escape`? | `3a`–`3f` | **Open** |
| **Q-04** | Phone & Locale | Is `+91` / `Asia/Kolkata (IST)` / `₹` INR India-only or multi-locale/multi-currency? | `3a` Phone, `3e`, `3g`, `C*` | **Open** |
| **Q-05** | Signup & OTP Flow | Does `Create Account` (`3c`) go directly to `3f` or via email OTP (`3e`)? Does Phone OTP (`3e`) auto-create new accounts? | `3c`, `3e`, `3f` | **Open** |
| **Q-06** | Design System | Confirm base app font (`Geist`?), exact modal box-shadows, focus/hover tokens, and mobile (`<768px`) responsive layouts. | All 41 frames | **Open** |
| **Q-07** | Landing Page | Confirm final copy, assets, and destinations for `Hero` (`Get Started`, `Learn More`) and `Nav 1`–`Nav 4`. | `Hero`, Blurred Nav | **Open** |
| **Q-08** | CTA Color States (`3f`) | Standardize `3f` `Continue` across disabled (`#E5E5E8` vs `#8A8A94`) and active (`#18171D` vs `#592EFF`) states. | `3f` | **Open** |
| **Q-10** | `3g` Preview Data | Should `3g` bind the Creator's real name (`Aanya Kapoor`) + cropped avatar or display static demo data (`Maya Chen`)? | `3g` | **Open** |
| **Q-11** | Missing Auth Edge States | Confirm Phone `3a` error, expired OTP, OAuth failure, `eye-off` icon (`3c` shows plain text with standard eye icon), and loading spinners. | `3a`–`3f` | **Open** |
| **Q-13** | Dual Domain & Profile | Standardize `creators.app/<username>` vs `creator.link/<username>` and mock identities (`Aanya`/`Karina Dang`/`aisha`). | `3f`, `3g`, `C*` | **Open** |
| **Q-14** | Bookings UI Variants | Reconcile `C5`–`C27` (`Learn & Earn`, `Barter collaborations`, `Availability`/`Pricing` tabs) and `Main`–`C50` (`Brands | Fans` toggle, `Schedule a brand call`, `Your booking link`, `C32` mini KPIs, `1,000` placeholder KPIs). | `C0`–`C51b` | **Open** |
| **Q-15** | Copy & Frame Naming | Fix `GET STARTED · 2 STEPS + 2 s OPTIONAL` typo (`C0 (alt)`), `Needs your response: 03` vs `2 from fans · 2 from brands` math (`C32`), and `C49` (`More menu (⋯)` vs `Cancel all upcoming calls`). | `C0 (alt)`, `C32`, `C49` | **Open** |
