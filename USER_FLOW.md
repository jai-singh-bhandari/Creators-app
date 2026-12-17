# User Flow & Navigation Map — PurpleMerit (Creators.app)

> **Status:** FINAL END-TO-END USER JOURNEY & ROUTE MAP (Consolidated Across All 5 Batches / 41 Frames)
> **Scope Rule:** Only transitions directly observable or explicitly linked from UI triggers across Batches 1–5 are mapped. Unprovided destinations are marked `[TBD / Missing Screen]`.

---

## Complete End-to-End User Journey (Batches 1–5)

```mermaid
flowchart TD
    L["Landing Page Header (Blurred in 3a–3f) + Hero"] -->|"Get Started / Join as a Creator (Inferred)"| A3_E["3a — Sign In or Sign Up (Creator) — ACC-001"]
    L -->|"Learn More"| LM["[TBD: Scroll / Info Destination]"]

    A3_E -->|"Toggle: Use Mobile Number"| A3_P["3a — Sign In or Sign Up via Phone (Creator) — ACC-001a"]
    A3_P -->|"Toggle: Use Email"| A3_E

    A3_E -->|"Enter Email"| A3_EF["3a — Sign In or Sign Up (Creator) — Filled (Active)"]
    A3_EF -->|"Invalid Email Submit"| A3_ERR["3a — Error (Invalid Email)"]
    A3_ERR -->|"Fix Email"| A3_EF
    A3_EF -->|"Continue with Email (Existing Account)"| B3["3b — Continue with Email (Existing Account) — ACC-001"]
    A3_EF -->|"Continue with Email (New Account)"| C3["3c — Continue with Email (New Account) — ACC-001"]

    A3_E -->|"Sign in with Google / Apple"| OAUTH["[TBD: OAuth Consent & Callback -> 3f or Dashboard]"]
    A3_EF -->|"Sign in with Google / Apple"| OAUTH

    B3 -->|"← Back or Edit Email"| A3_EF
    B3 -->|"Forgot password?"| REC1["3b-recovery-1 — Reset Password (Request) — ACC-006"]
    REC1 -->|"← Back"| B3
    REC1 -->|"Edit Email"| A3_EF
    REC1 -->|"Send Reset Link"| REC2["3b-recovery-2 — Check Your Inbox — ACC-006"]
    REC2 -->|"← Back"| REC1
    REC2 -->|"Edit Email"| A3_EF
    REC2 -->|"Resend link"| REC2
    REC2 -->|"Back to Log In"| B3
    REC2 -->|"Email Reset Link [Missing Screen]"| RESET_NEW["[Missing: Set New Password]"]

    B3 -->|"Enter Password"| B3F["3b — Continue with Email (Existing Account) — Filled (Active)"]
    B3F -->|"Wrong Password"| B3_ERR["3b — Error (Incorrect Password)"]
    B3_ERR -->|"Forgot password?"| REC1
    B3_ERR -->|"Retry Password"| B3F
    B3F -->|"Log In"| POST_LOGIN["[TBD: Creator Dashboard / App]"]

    C3 -->|"← Back or Edit Email"| A3_EF
    C3 -->|"Fails 8+ char/letter/num/sym"| C3_ERR["3c — Error (Weak Password)"]
    C3_ERR -->|"Meet Password Rules"| C3F
    C3 -->|"Enter Valid Password"| C3F["3c — Continue with Email (New Account) — Filled (Active)"]
    C3F -->|"Create Account (Uncertain if 3e or direct)"| F3["3f — Profile Completion (Creator) — PRO-001"]

    A3_P -->|"Enter Mobile Number"| A3_PF["3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)"]
    A3_PF -->|"Send Code"| E3["3e — OTP Verification — ACC-004"]

    E3 -->|"← Back"| A3_PF
    E3 -->|"Resend (after 00:30)"| E3
    E3 -->|"Enter 6-digit Code"| E3F["3e — OTP Verification — Filled (Active)"]
    E3F -->|"Wrong OTP"| E3_ERR["3e — Error (Incorrect Code)"]
    E3_ERR -->|"Re-enter Code"| E3F
    E3F -->|"Verify (New Creator, Inferred)"| F3
    E3F -->|"Verify (Existing Creator)"| POST_LOGIN

    F3 -->|"Submit Without Photo"| F3_REQ["3f — Upload Error (-1: Photo Required)"]
    F3 -->|"Select >5MB / Invalid File"| F3_SIZE["3f — Upload Error (Invalid File >5MB)"]
    F3 -->|"Select Valid Image"| F3_CROP["3f — Crop Photo (After Upload)"]
    F3_CROP -->|"Upload Network Failure"| F3_CROP_ERR["3f — Crop Photo (Upload Failed)"]
    F3_CROP_ERR -->|"Try Again"| F3_CROP
    F3_CROP_ERR -->|"Cancel"| F3
    F3_CROP -->|"Cancel"| F3
    F3_CROP -->|"Save Photo"| F3_P2["3f — Profile Completion (Creator) — PRO-002"]
    F3 -->|"Fill Name & Username"| F3_FA["3f — Profile Completion (Creator) — Filled (Active)"]
    F3_FA -->|"Username Taken"| F3_UN_ERR["3f — Error (Username Taken + Pills)"]
    F3_UN_ERR -->|"Pick Suggestion Pill"| F3_FA
    F3_FA -->|"Click Avatar (+)"| F3_CROP
    F3_P2 -->|"Replace Photo"| F3_CROP
    F3_P2 -->|"Continue (with Photo + Unique Username)"| G3["3g — Your Website (Preview + Customize) — New"]

    G3 -->|"Complete Building the Website"| BUILDER_NEXT["[TBD: Further Site Setup / Builder]"]
    G3 -->|"Skip to Dashboard"| DASH_HOME["Creator Dashboard (Home / Bookings)"]

    DASH_HOME -->|"Sidebar: Bookings (First-Time)"| C0["C0 (alt) — Bookings: First-time intro"]
    DASH_HOME -->|"Sidebar: Bookings (Active)"| MAIN["Main — Bookings Operations Dashboard"]
    C0 -->|"Set up bookings / Set hours & prices"| C5["C5 — Calls: Availability & pricing · Availability tab"]
    C0 -->|"Let AI take brand calls"| AI_SETUP["[Missing: AI Brand-Call Agent Setup]"]

    C5 -->|"+ Add hours"| C25["C25 — Inline Add Hours + Time Picker"]
    C25 -->|"✓ / ×"| C5
    C5 -->|"Copy"| C26["C26 — Copy Hours Popover"]
    C26 -->|"Copy to N days"| C26B["C26b — Copy Again (Same Hours Detection)"]
    C26B -->|"Copy / Cancel"| C5
    C5 -->|"Add unavailable days"| C27["C27 — Add Unavailable Days Modal (+ Conflict Warning)"]
    C27 -->|"Confirm / Cancel / ×"| C5
    C5 -->|"← Bookings"| MAIN
    C5 -->|"Open ↗ (creator.link/aisha)"| PUB_BOOK["[Missing: Public Fan/Brand Booking Page]"]

    %% Active Bookings Operations & Call Join Lifecycle
    MAIN -->|"Manage availability & Pricing"| C5
    MAIN -->|"View all › (AI Brand Agent)"| AI_SUM["[Missing: AI Brand Call Summaries (Zomato, Lenskart)]"]
    MAIN -->|"View details ›"| C23["C23 — Fan Request Side Panel (500px)"]
    C23 -->|"Accept"| MAIN
    C23 -->|"Decline"| C36["C36 — Decline Fan Request Modal (560px)"]
    MAIN -->|"Decline"| C36
    C36 -->|"Decline request"| C32["C32 — After Decline (Priya Refunded Toast + Undo)"]
    C32 -->|"Undo"| MAIN

    MAIN -->|"T-10 min Join Window"| C48["C48 — Join Window Open (Lobby Ready)"]
    MAIN -->|"More / Bulk Cancel"| C49["C49 — Upcoming Call / Cancel All Upcoming Calls"]
    C48 -->|"Call Start Time"| C50["C50 — Call Has Started (Live Join Now)"]
    C48 -->|"Join call / Join"| CALL_ROOM["[Missing: Call Lobby & Video/Voice Room]"]
    C50 -->|"Join now"| CALL_ROOM

    %% Global Any-Page Call Notifications
    DASH_HOME -.->|"T-10 min Global Alert"| C51["C51 — Any page: Upcoming Call Notification"]
    C51 -->|"Open lobby"| CALL_ROOM
    C51 -.->|"Call Start Time"| C51B["C51b — Any page: Call Started Notification"]
    DASH_HOME -.->|"Call Live Global Alert"| C51B
    C51B -->|"Join now"| CALL_ROOM
```

---

## Application Routes & Overlay Architecture (Proposed from Observed Screens)

| Surface / Route (Proposed) | Screen(s) | Presentation Type | Entry Points | Exit / Child Overlays |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Hero` (+ Blurred Nav) | Public Landing Page | Direct URL | Opens Auth Modal (`3a`) |
| `/?auth=signin` (or `/auth`) | `3a` (Email/Phone), `3b`, `3b-recovery-*`, `3c`, `3e` | `560px` Centered Modal Stack | `Get Started`, `Join as a Creator` | Advances to `/onboarding/profile` (`3f`) or `/dashboard` |
| `/onboarding/profile` | `3f` (All 6 states + `Crop Photo` / `Upload Failed`) | `440px` Centered Modal Stack | New account creation (`3c`/`3e`/OAuth) | Advances to `/onboarding/website` (`3g`) |
| `/onboarding/website` | `3g — Your Website (Preview + Customize)` | Full-Page Split Workspace | `3f` `Continue` | Exits to `/dashboard` (`Skip` / `Complete`) |
| `/dashboard` | Skeleton behind `C51`/`C51b` (`Good afternoon, Aanya`) | App Shell (`265px` Sidebar) | Login / `3g` | Sidebar nav, Global Call Toasts (`C51`/`C51b`) |
| `/dashboard/bookings` (Intro) | `C0 (alt)` | App Shell Page (First-Time) | Sidebar `Bookings` (0 setup) | `/dashboard/bookings/availability` (`C5`), AI Setup |
| `/dashboard/bookings` (Active) | `Main`, `C32`, `C48`, `C49`, `C50` | App Shell Page (Active) | Sidebar `Bookings`, `← Bookings` | `C23` Drawer, `C36` Modal, `C5`, Call Lobby/Room |
| `/dashboard/bookings/availability` | `C5`, `C25`, `C26`, `C26b`, `C27` | App Shell Page + Popovers/Modal | `C0 (alt)`, `Manage availability & Pricing` | `C25` Inline, `C26`/`C26b` Popovers, `C27` Modal |
| `/<username>` (`creators.app/aanya`) | Previewed inside `3g` | Public Creator Microsite | Shared link, `YOUR WEBSITE` card | `Send Enquiry`, `Subscribe`, `Join`, `Log In` |
| `creator.link/<username>` | Referenced in `C5`–`C27`, `C36` | Public 1:1 Booking Page | `Open ↗`, `Preview booking page`, Decline link | *[Missing in Batches 1–5]* |

---

## Screen-to-Screen Transition Matrix (Consolidated Across All 5 Batches)

| Source Screen | Trigger / Element | Condition / State | Destination Screen | Confidence |
| :--- | :--- | :--- | :--- | :--- |
| `Hero` | `Get Started` button | Click | `3a — Sign In or Sign Up (Creator) — ACC-001` (or missing `1*`/`2*` step) | **Uncertain** (Inferred from blurred background) |
| `Hero` | `Learn More` button | Click | Unknown (anchor scroll or marketing page) | **Missing** |
| Blurred Top Nav | `Join as a Creator` / `Nav 1–4` | Click | `3a` / Unknown | **Uncertain** |
| `3a — Sign In or Sign Up (Creator) — ACC-001` | `Use Mobile Number` link | Click | `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a` | **Confirmed** |
| `3a — Sign In or Sign Up (Creator) — ACC-001` | Email input | Valid email entered | `3a — Sign In or Sign Up (Creator) — Filled (Active)` | **Confirmed** |
| `3a — Sign In or Sign Up (Creator) — Filled (Active)` | `Continue with Email` | Account exists | `3b — Continue with Email (Existing Account) — ACC-001` | **Confirmed** |
| `3a — Sign In or Sign Up (Creator) — Filled (Active)` | `Continue with Email` | Account does not exist | `3c — Continue with Email (New Account) — ACC-001` | **Confirmed** |
| `3a` (Email) | `Sign in with Google` / `Sign in with Apple` | Click | External OAuth provider flow -> Post-auth destination | **Partially Confirmed** (Post-OAuth destination missing) |
| `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a` | `Use Email` link | Click | `3a — Sign In or Sign Up (Creator) — ACC-001` | **Confirmed** |
| `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a` | Phone input | Valid phone entered | `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)` | **Confirmed** |
| `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)` | `Send Code` | Click | `3e — OTP Verification — ACC-004` | **Confirmed** (`+91 98765 43210` matches across frames) |
| `3b — Continue with Email (Existing Account) — ACC-001` | `←` Back or `Edit` | Click | `3a — Sign In or Sign Up (Creator)` (pre-filled or empty) | **Confirmed** |
| `3b — Continue with Email (Existing Account) — ACC-001` | `Forgot password?` | Click | `3b-recovery-1 — Reset Password (Request) — ACC-006` | **Confirmed** (Batch 2) |
| `3b-recovery-1 — Reset Password (Request) — ACC-006` | `Send Reset Link` | Click | `3b-recovery-2 — Check Your Inbox — ACC-006` | **Confirmed** |
| `3b-recovery-1 — Reset Password (Request) — ACC-006` | `←` Back | Click | `3b — Continue with Email (Existing Account) — ACC-001` | **Confirmed** |
| `3b-recovery-1` / `3b-recovery-2` | `Edit` | Click | `3a — Sign In or Sign Up (Creator)` | **Confirmed** |
| `3b-recovery-2 — Check Your Inbox — ACC-006` | `Back to Log In` | Click | `3b — Continue with Email (Existing Account) — ACC-001` | **Confirmed** |
| `3b-recovery-2 — Check Your Inbox — ACC-006` | `←` Back | Click | `3b-recovery-1 — Reset Password (Request) — ACC-006` | **Confirmed** |
| `3b-recovery-2 — Check Your Inbox — ACC-006` | `Resend link` | Click | Re-sends email, stays on `3b-recovery-2` | **Confirmed** |
| `3b — Continue with Email (Existing Account) — ACC-001` | Password input | Non-empty password | `3b — Continue with Email (Existing Account) — Filled (Active)` | **Confirmed** |
| `3b — Continue with Email (Existing Account) — Filled (Active)` | `Log In` | Valid credentials | Post-login Creator dashboard / workspace | **Missing** |
| `3c — Continue with Email (New Account) — ACC-001` | `←` Back or `Edit` | Click | `3a — Sign In or Sign Up (Creator)` | **Confirmed** |
| `3c — Continue with Email (New Account) — ACC-001` | Password input | Meets criteria (`8+ chars...`) | `3c — Continue with Email (New Account) — Filled (Active)` | **Confirmed** |
| `3c — Continue with Email (New Account) — Filled (Active)` | `Create Account` | Click | `3f — Profile Completion (Creator) — PRO-001` (or via `3e` OTP) | **Partially Confirmed** (`3f` follows signup) |
| `3e — OTP Verification — ACC-004` | `←` Back | Click | `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)` | **Confirmed** |
| `3e — OTP Verification — ACC-004` | 6-digit OTP inputs | All 6 digits entered | `3e — OTP Verification — Filled (Active)` | **Confirmed** |
| `3e — OTP Verification — ACC-004` | `Resend in 00:30` | Timer reaches `00:00` + Click | Re-dispatches OTP and resets timer | **Uncertain** (`00:00` clickable state not shown) |
| `3e — OTP Verification — Filled (Active)` | `Verify` | New vs. existing user | `3f — Profile Completion (Creator) — PRO-001` (new) / Dashboard (existing) | **Partially Confirmed** |
| `3f — Profile Completion (Creator) — PRO-001` | Avatar `+` upload | File selected | `3f — Profile Completion (Creator) — Crop Photo (After Upload)` | **Confirmed** |
| `3f — Profile Completion (Creator) — PRO-001` | Name + Username fields | Non-empty valid inputs | `3f — Profile Completion (Creator) — Filled (Active)` | **Confirmed** |
| `3f — Crop Photo (After Upload)` | `Cancel` | Click | Previous `3f` state (`PRO-001` or `Filled (Active)`) | **Confirmed** |
| `3f — Crop Photo (After Upload)` | `Save Photo` | Click | `3f — Profile Completion (Creator) — PRO-002` | **Confirmed** |
| `3f — PRO-002` | `Replace Photo` | File selected | `3f — Profile Completion (Creator) — Crop Photo (After Upload)` | **Confirmed** |
| `3f — Filled (Active)` / `3f — PRO-002` | `Continue` | Click | `3g — Your Website (Preview + Customize) — New` | **Confirmed** (`creators.app/aanya` matches across `3f` & `3g`) |
| `3g — Your Website (Preview + Customize) — New` | Color swatches / Font rows | Click | Updates live microsite preview in-place | **Confirmed** |
| `3g — Your Website (Preview + Customize) — New` | `Complete Building the Website` | Click | Further website builder / setup step or Dashboard | **Missing** |
| `3g — Your Website (Preview + Customize) — New` | `Skip to Dashboard` | Click | Creator Dashboard (`Home` / `Bookings`) | **Confirmed** |
| `3a — Sign In or Sign Up (Creator) — Filled (Active)` | `Continue with Email` | Malformed email (`aanya.kapoor`) | `3a — Sign In or Sign Up (Creator) — Error (Invalid Email)` | **Confirmed** (Batch 3) |
| `3b — Continue with Email (Existing Account) — Filled (Active)` | `Log In` | Wrong password | `3b — Continue with Email (Existing Account) — Error (Incorrect Password)` | **Confirmed** (Batch 3) |
| `3b — Error (Incorrect Password)` | `Forgot password?` | Click | `3b-recovery-1 — Reset Password (Request) — ACC-006` | **Confirmed** (Batch 3) |
| `3c — Continue with Email (New Account)` | Password input | Fails `8+ chars + letter + number + symbol` | `3c — Continue with Email (New Account) — Error (Weak Password)` | **Confirmed** (Batch 3) |
| `3e — OTP Verification — Filled (Active)` | `Verify` | Wrong 6-digit code | `3e — OTP Verification — Error (Incorrect Code)` | **Confirmed** (Batch 3) |
| `3f — Profile Completion (Creator)` | `Continue` / Username blur | Username already taken | `3f — Profile Completion (Creator) — Error (Username Taken)` | **Confirmed** (Batch 3) |
| `3f — Error (Username Taken)` | Suggestion pill (`aanya.kapoor`, `aanya_k`, `itsaanya`) | Click | Populates `Username` field & updates URL preview | **Confirmed** (Batch 3) |
| `3f — Profile Completion (Creator)` | Avatar upload | File > 5MB or non-PNG/JPG | `3f — Profile Completion (Creator) — Upload Error (Invalid File)` | **Confirmed** (Batch 3) |
| `3f — Profile Completion (Creator)` | `Continue` | No profile photo uploaded | `3f — Profile Completion (Creator) — Upload Error (Invalid File)-1` (`A profile photo is required`) | **Confirmed** (Batch 3) |
| `3f — Crop Photo (After Upload)` | `Save Photo` | Network / upload error | `3f — Profile Completion (Creator) — Crop Photo (Upload Failed)` | **Confirmed** (Batch 3) |
| `3f — Crop Photo (Upload Failed)` | `Try Again` | Click | Retries photo upload | **Confirmed** (Batch 3) |
| `3f — Crop Photo (Upload Failed)` | `Cancel` | Click | Returns to `3f — Profile Completion (Creator)` | **Confirmed** (Batch 3) |
| `C0 (alt) — Bookings_ First-time intro` | `Set up bookings ↗` / `Set hours & prices` | Click | `C5 — Calls_ Availability & pricing · Availability tab` (or `C1`–`C4`) | **Partially Confirmed** (Batch 4) |
| `C0 (alt) — Bookings_ First-time intro` | `Let AI take brand calls` (Step 2) | Click | AI Brand-Call Agent setup screen | **Missing** |
| `C5 — Calls_ Availability` | `← Bookings` | Click | Bookings main / upcoming calls view (`C1`–`C4`?) | **Missing** |
| `C5 — Calls_ Availability` | `+` (Add slot on a day) | Click | `C25 — Availability_ + Add hours (inline edit)` | **Confirmed** |
| `C25 — + Add hours (inline edit)` | `✓` / `×` | Click | Updates or discards inline slot, returns to `C5` | **Confirmed** |
| `C5 — Calls_ Availability` | `Copy` (Day row) | Click | `C26 — Availability_ Copy hours (Popover)` | **Confirmed** |
| `C26 — Copy hours (Popover)` | `Copy to N days` | Click | Copies slots to selected days (`C26b` shows subsequent state) | **Confirmed** |
| `C26` / `C26b` | `Cancel` | Click | Closes popover without copying | **Confirmed** |
| `C5 — Calls_ Availability` | `Add unavailable days` | Click | `C27 — Availability_ Add unavailable days (Modal)` | **Confirmed** |
| `C27 — Add unavailable days (Modal)` | `Add unavailable days` / `Cancel` / `×` | Click | Appends date block (or cancels) and closes modal | **Confirmed** |
| `C5`–`C27` Floating Bar | `Open ↗` | Click | Public Creator booking page (`creator.link/aisha`) | **Missing** |
| `C27` Background Tab Bar | Second tab (`Pricing`?) | Click | Call Pricing / Call Types configuration (`C5` title references `Availability & pricing`) | **Missing** |
| `Main` (Bookings Active) | `Manage availability & Pricing` | Click | `C5 — Calls_ Availability & pricing · Availability tab` | **Confirmed** (Batch 5) |
| `Main` (Bookings Active) | `View details ›` | Click | `C23 — Calls_ View details · Fan request (Side panel)` | **Confirmed** (Batch 5) |
| `Main` / `C23` | `Decline` | Click | `C36 — Calls_ Decline · Fan (Modal)` | **Confirmed** (Batch 5) |
| `Main` / `C23` | `Accept` | Click | Confirms call, moves to `UPCOMING`, rejects competing slot request | **Confirmed** |
| `C36 — Decline · Fan (Modal)` | `Decline request` | Click | `C32 — Calls_ After Decline (Priya refunded)` | **Confirmed** (Batch 5) |
| `C36 — Decline · Fan (Modal)` | `Cancel` / `×` | Click | Closes modal, returns to `Main` / `C23` | **Confirmed** (Batch 5) |
| `C32 — After Decline` | `Undo` (Green toast) | Click | Reverses decline & restores request | **Partially Confirmed** |
| `Main` (Bookings Active) | `View all ›` (AI Agent Banner) | Click | AI Brand-Call Summaries (`Zomato` & `Lenskart`) | **Missing** |
| `Main` (Bookings Active) | `Past calls ›` / `Schedule a brand call` / `Brands` tab | Click | Past calls / Brand call scheduler / Brand requests | **Missing** |
| `C48 — Join window open` | `Join call` / `Join` (`T-10 min`) | Click | Pre-call Camera & Mic Lobby | **Missing** |
| `C49 — Upcoming call` | `Cancel all upcoming calls` | Click | Bulk cancel confirmation modal | **Missing** |
| `C50 — Call has started` | `Join now` | Click | Active Video/Voice Call Room | **Missing** |
| `C51 — Upcoming call notification` | `Open lobby` | Click | Pre-call Camera & Mic Lobby | **Missing** |
| `C51 — Upcoming call notification` | `Remind me in 5 min` / `×` | Click | Snoozes 5 min / dismisses toast | **Confirmed** |
| `C51b — Call started notification` | `Join now` / `Dismiss` | Click | Active Call Room / dismisses toast | **Partially Confirmed** |

---

## Navigation Patterns Observed (All 5 Batches)
- **Step-Based Modal Stack (`3a`–`3f`):** Authentication, password recovery, profile completion, and photo cropping swap content inside centered modals (`560px` for auth/recovery, `440px` for profile onboarding) over the blurred landing backdrop.
- **Full-Page Onboarding Transition (`3g`):** Exits the modal overlay into a full-page (`1440 × 1168`) two-column workspace with live microsite preview and theme customization.
- **Persistent Dashboard Shell (`C0`–`C51b`):** Post-onboarding Creator workspace uses a fixed `265px` left sidebar (`OVERVIEW`, `MAIN`, `MORE`), contextual breadcrumb back-links (`← Bookings`), inline popovers (`C25`, `C26`, `C26b`), a `500px` right slide-over detail drawer (`C23`), `560px` action modals with `×` close & `rgba(0,0,0,0.40)` scrim (`C27`, `C36`), bottom-center undo toasts (`C32`), and top-right global call alerts (`C51`, `C51b`).
