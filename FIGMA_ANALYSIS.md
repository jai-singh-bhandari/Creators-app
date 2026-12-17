# Figma Analysis — PurpleMerit (Creators.app)

> **Status:** FINAL CONSOLIDATED ANALYSIS — All 5 Batches Analyzed (**41 PNG frames total** / **19 consolidated logical views**; ~45 originally estimated)
> **Figma Source:** [PurpleMerit Figma File](https://www.figma.com/design/I7QyGkQjX0KHp20IY11yVL/PurpleMerit?node-id=0-1&t=ymDUpvwUfFT3q93o-1)
> **Scope Rule:** Only screens provided across Batches 1–5 are documented as observed. Missing frames, unshown states, and unprovided flows remain explicitly flagged.

---

## Consolidated Batch Overview (All 5 Batches)

| Batch | Frames Included | Count | Primary Focus | Dimensions |
| :--- | :--- | :--- | :--- | :--- |
| **Batch 1** | `Hero`, `3a` (×4), `3b` (×2), `3c` (×2), `3e` (×2) | 11 | Lo-Fi Hero & Creator Auth Modals (Email, Phone, Password, OTP) | `1440×1331` (`Hero`), `1440×960` (`3*`) |
| **Batch 2** | `3b-recovery-1`, `3b-recovery-2`, `3f` (×4), `3g` | 7 | Password Reset, Profile Completion + Photo Cropper, Website Preview & Customizer | `1440×960` (`3b-r*`, `3f`), `1440×1168` (`3g`) |
| **Batch 3** | `3a` Error, `3b` Error, `3c` Error, `3e` Error, `3f` Errors (×4) | 8 | Form Validation, Credential/OTP Errors, Username Suggestions, Upload Errors | `1440×960` (All 8) |
| **Batch 4** | `C0 (alt)`, `C5`, `C25`, `C26`, `C26b`, `C27` | 6 | Creator Dashboard Shell, Bookings Intro, Availability & Scheduling Modals/Popovers | `1440×1024` (All 6) |
| **Batch 5** | `Main`, `C23`, `C32`, `C36`, `C48`, `C49`, `C50`, `C51`, `C51b` | 9 | Bookings Operations Dashboard, Fan Request Drawer, Decline Flow, Call Join Lifecycle & Global Notifications | `1180×1024` (`Main`), `1440×1024`, `1440×1202` |
| **Total** | **41 PNG Frames -> 19 Logical Views** | **41** | **End-to-End Creator Auth, Onboarding, Microsite Setup & Call Bookings** | Desktop (`1180`–`1440 px` wide) |

### Cross-Batch Consolidated Findings
- **Brand & Product Model:** Two-sided **`Creators.app`** platform connecting **Creators** (`creators.app/<username>`) with **Fans** and **Brands** for paid 1:1 Video/Voice calls, memberships/subscriptions, and brand collaborations, with India-first defaults (`+91`, `Asia/Kolkata (IST)`, `₹` INR).
- **Complete Modal & Shell Consistency:** Auth/recovery modals (`3a`–`3e`, `3b-recovery-*`) and dashboard action modals (`C27`, `C36`) share a `560 px` centered card width; Profile onboarding (`3f`) uses `440 px`; Request Details (`C23`) uses a `500 px` right slide-over drawer; Dashboard uses a `265 px` `#F5F6F9` left sidebar (`Main.png` = `1180 px` content-only variant).
- **Full AI Booking Scope Identified (Batches 4–5):**
  1. **AI Voice Brand-Call Agent (`C0 (alt)`):** Speaks in the Creator's voice, qualifies brand budget & timeline, and generates structured call summaries.
  2. **AI Call Log Banner (`Main`–`C50`):** Surfacing live brand-agent activity (*"Your AI agent spoke with 2 brands — Zomato and Lenskart · View all >"*).
  3. **AI Scheduling & Barter Guardrails (`C5`–`C27`):** Follows weekly hours when enabled, continues taking brand calls on Creator-marked Unavailable Days, and explicitly **never** takes Barter collaboration calls (`<10k` Instagram followers).
- **Consolidated Inconsistencies Across the 41 Frames:**
  1. **KPI Metric Placeholder Card (`Main`, `C32`, `C48`–`C50`):** Top 4 KPI cards repeat identical dummy values (`Total live streams / video calls / audio calls / bookings`: `1,000`, `+12 from last week`) — obviously lo-fi placeholder cards.
  2. **Booking Header & Sidebar Variants (`C0`–`C51b`):** `Brands | Fans` segmented toggle + `Schedule a brand call` + `Your booking link` appear in `C23`/`C36` but are absent in `Main`/`C32`/`C48`–`C50`; `Needs your response / Upcoming / Earned` summary cards appear only in `C32`; `Learn & Earn` & `Barter collaborations` vary across `C5` vs. `C25`–`C27`.
  3. **Dual Domain & Identity Strings:** `creators.app/aanya` (`AK` / `Aanya Kapoor`), `Karina Dang` (`KD`), `Maya Chen` (`3g` preview), and `creator.link/aisha` (booking link).
  4. **`C49` Frame Naming Mismatch:** Named `Upcoming call · More menu (⋯)`, yet displays a bottom red `Cancel all upcoming calls` button with no open `⋯` popover menu.
  5. **`3f` CTA Color Divergence & `C0 (alt)` Copy Typo:** `#18171D` vs. `#592EFF` vs. `#8A8A94` on `3f` `Continue`; `GET STARTED · 2 STEPS + 2 s OPTIONAL` typo in `C0 (alt)`.

---

## Batch 1: Screen-by-Screen Analysis

### 1. `Hero`
- **Original Frame Name:** `Hero`
- **Purpose:** Lo-fi wireframe hero section for the public landing page, introducing value proposition copy, primary/secondary CTAs, and a hero media container.
- **Layout Structure & Dimensions:**
  - Frame size: `1440 × 1331 px`.
  - Centered single-column vertical stack on `#FAFAFA` canvas.
  - Content block vertically positioned in upper-middle area: eyebrow -> headline (2 lines) -> supporting copy (2 lines) -> horizontal button pair -> large media placeholder (`1000 × 460 px`, centered horizontally from `x=220` to `x=1219`).
- **Header, Sidebar, Footer & Navigation:**
  - None visible inside the `Hero` frame itself. *(Note: The blurred background of screens `3a`–`3e` reveals a top navbar above the hero section with a left logo box, 4 center links `Nav 1`–`Nav 4`, and a right `Join as a Creator` CTA button; no sidebar or footer is visible in Batch 1.)*
- **Colors, Typography & Spacing:**
  - Background: `#FAFAFA`.
  - Eyebrow: Uppercase, wide letter-spacing, muted gray (`PLACEHOLDER EYEBROW TEXT`).
  - Headline: Large bold sans-serif (`Lo-Fi Dummy Headline Goes` / `Here`), dark charcoal.
  - Supporting copy: Medium-regular body copy, muted gray, 2 lines centered.
  - Primary CTA (`Get Started`): `#4D4D4D` fill, `#FFFFFF` text, `120 × 41 px`, subtle rounded corners.
  - Secondary CTA (`Learn More`): `#FFFFFF` fill, `1px` gray border, dark gray text, `132 × 41 px`, `10px` gap from Primary CTA.
  - Media container: `#D9D9D9` solid fill, `1000 × 460 px`, centered label `IMAGE PLACEHOLDER`.
- **Buttons, Forms & Input Fields:**
  - `Get Started` (Primary solid button).
  - `Learn More` (Secondary outlined button).
  - No forms or input fields.
- **Images, Icons & Assets:**
  - One `1000 × 460 px` lo-fi rectangular media placeholder (`IMAGE PLACEHOLDER`). No icons.
- **Interactive Elements:**
  - `Get Started` button.
  - `Learn More` button.
- **Validation, Loading, Success & Error States:**
  - None visible (static lo-fi section).
- **Navigation Destination:**
  - **Uncertain / Not Documented in Batch 1:** `Get Started` likely opens the `3a` Sign In / Sign Up modal or a preceding onboarding/role-selection screen (`1*`/`2*` missing); `Learn More` destination (scroll anchor vs. info page) is unconfirmed.
- **Reusable Components:**
  - Lo-fi CTA Button Pair (Primary / Secondary), Hero Text Stack, Media Placeholder Box.

---

### 2. `3a — Sign In or Sign Up (Creator) — ACC-001`
- **Original Frame Name:** `3a — Sign In or Sign Up (Creator) — ACC-001`
- **Purpose:** Default/empty entry modal allowing Creators to sign in or sign up using Email or OAuth (Google / Apple), with an option to switch to Mobile Number authentication.
- **Layout Structure & Dimensions:**
  - Frame size: `1440 × 960 px`.
  - Background: Blurred/lightened landing page (`#FEFEFE` page bg, `#F7F7F7` blurred hero box).
  - Modal Card: `560 px` wide (`x=440..999`), centered horizontally, `~49 px` (`48 px` design token) horizontal inner padding (`462 px` content width), `1px solid #E2E0E6` border, soft drop shadow, rounded corners.
  - Vertical stack inside modal: Brand logo placeholder circle (top center) -> Title + Subtitle (centered) -> Label row (`Email` left, `Use Mobile Number` toggle right) -> Email text input (`462 × 56 px`) -> Disabled primary CTA (`462 × 48 px`) -> Full-width horizontal divider (`1px solid #F0EEEB`) -> Two stacked OAuth buttons (`462 × 42 px` each, `12px` vertical gap).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred background top bar visible (`Logo placeholder`, `Nav 1`–`Nav 4`, `Join as a Creator`).
  - Modal itself has **no close (`×`) button** and **no back (`←`) arrow** in this initial state.
- **Colors, Typography & Spacing:**
  - Card surface: `#FFFFFF`, border `#E2E0E6`.
  - Logo placeholder: Circular checkerboard pattern (~`70 px` diameter).
  - Heading: `Welcome to Creators.app` (semi-bold dark `#18171D` / `#353241`).
  - Subtitle: `Please sign in or sign up below.` (muted gray `#686570`).
  - Field label: `Email` (semi-bold dark).
  - Mode switch link: `[phone icon] Use Mobile Number` (dark muted gray).
  - Input placeholder: `you@email.com`, border `#E2E0E6`, `56 px` height.
  - Primary CTA (`Continue with Email`): Disabled fill `#E5E5E8`, muted gray text.
  - OAuth buttons (`Sign in with Google`, `Sign in with Apple`): `#FAFAF8` fill, `1px solid #E2E0E6` border, `42 px` height.
- **Buttons, Forms & Input Fields:**
  - Email input (`type="email"`, placeholder `you@email.com`).
  - `Use Mobile Number` inline toggle action.
  - `Continue with Email` submit button (disabled).
  - `Sign in with Google` OAuth button.
  - `Sign in with Apple` OAuth button.
- **Images, Icons & Assets:**
  - Circular checkerboard brand logo placeholder (`IMAGE` / transparent grid placeholder).
  - Mobile phone outline icon next to `Use Mobile Number`.
  - Multi-color Google `G` logo icon.
  - Solid black Apple logo icon.
- **Interactive Elements:**
  - `Use Mobile Number` toggle.
  - Email text field.
  - `Continue with Email` button (non-interactive while disabled).
  - `Sign in with Google` button.
  - `Sign in with Apple` button.
  - *(Uncertain: Clicking outside backdrop to dismiss modal is not documented.)*
- **Validation, Loading, Success & Error States:**
  - **Empty/Disabled state shown:** Button is `#E5E5E8` disabled when input is empty.
  - **Missing:** Inline email format validation error, network/OAuth failure, loading spinner.
- **Navigation Destination:**
  - Typing valid email -> `3a — Sign In or Sign Up (Creator) — Filled (Active)`.
  - Clicking `Use Mobile Number` -> `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`.
  - Clicking `Sign in with Google` / `Sign in with Apple` -> External OAuth consent (destination after OAuth not in Batch 1).
- **Reusable Components:**
  - `AuthModalCard`, `BrandAvatarPlaceholder`, `LabeledInputWithAction`, `PrimaryButton`, `SocialAuthButton`, `ModalDivider`, `BlurredLandingBackdrop`.

---

### 3. `3a — Sign In or Sign Up (Creator) — Filled (Active)`
- **Original Frame Name:** `3a — Sign In or Sign Up (Creator) — Filled (Active)`
- **Purpose:** Active/filled state of the Creator Email Auth Modal once an email address is entered, enabling submission.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 611 px` (`x=440..999, y=223..833`).
  - Identical structure to `3a — Sign In or Sign Up (Creator) — ACC-001`.
- **Header, Sidebar, Footer & Navigation:**
  - Same blurred landing header behind modal; no close button on modal.
- **Colors, Typography & Spacing:**
  - Email input value: `aanya@example.com` in dark text (`#353241` / `#18171D`).
  - Primary CTA (`Continue with Email`): Active solid `#18171D` fill, `#FFFFFF` semi-bold text, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - Email input populated with `aanya@example.com`.
  - `Continue with Email` button (enabled/active).
  - `Use Mobile Number`, `Sign in with Google`, `Sign in with Apple` remain interactive.
- **Images, Icons & Assets:**
  - Identical to `3a — Sign In or Sign Up (Creator) — ACC-001`.
- **Interactive Elements:**
  - Clicking `Continue with Email` triggers account-existence lookup / routing.
- **Validation, Loading, Success & Error States:**
  - **Active/Valid state shown:** Primary CTA transitions from `#E5E5E8` to `#18171D`.
  - **Missing:** Loading state during email lookup API call; invalid email error state.
- **Navigation Destination:**
  - If email belongs to an existing account -> `3b — Continue with Email (Existing Account) — ACC-001`.
  - If email is unregistered -> `3c — Continue with Email (New Account) — ACC-001`.
- **Reusable Components:**
  - Identical to `3a — Sign In or Sign Up (Creator) — ACC-001` (Active variant of `PrimaryButton`).

---

### 4. `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`
- **Original Frame Name:** `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`
- **Purpose:** Default/empty state for Creator authentication via Mobile Number, reached by toggling from Email mode.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 435 px` (`x=440..999, y=262..696`).
  - Shorter card height than Email `3a` because the divider and Google/Apple OAuth buttons are omitted.
- **Header, Sidebar, Footer & Navigation:**
  - Blurred background landing navbar; no modal close/back button.
- **Colors, Typography & Spacing:**
  - Same palette & `49 px` (`~48 px`) horizontal padding as `3a` Email.
  - Field label: `Mobile number` (left), toggle link `[envelope icon] Use Email` (right).
  - Input placeholder: `+91 00000 00000` (`56 px` height, `#E2E0E6` border).
  - Primary CTA (`Send Code`): Disabled `#E5E5E8` fill, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - Phone number input (placeholder `+91 00000 00000`). Note: No separate country code dropdown is shown; `+91` is inline in placeholder/value.
  - `Use Email` toggle action.
  - `Send Code` submit button (disabled).
- **Images, Icons & Assets:**
  - Circular checkerboard logo placeholder.
  - Envelope/mail outline icon next to `Use Email`.
- **Interactive Elements:**
  - `Use Email` toggle link.
  - Mobile number input field.
  - `Send Code` button (disabled).
- **Validation, Loading, Success & Error States:**
  - **Empty/Disabled state shown.**
  - **Missing:** Country code selector behavior (fixed `+91` vs. editable prefix?), phone format validation error, SMS rate-limit error, loading state.
- **Navigation Destination:**
  - Typing valid phone number -> `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)`.
  - Clicking `Use Email` -> `3a — Sign In or Sign Up (Creator) — ACC-001`.
- **Reusable Components:**
  - `AuthModalCard`, `BrandAvatarPlaceholder`, `LabeledInputWithAction`, `PrimaryButton`, `BlurredLandingBackdrop`.

---

### 5. `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)`
- **Original Frame Name:** `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)`
- **Purpose:** Active/filled state of the Phone Auth Modal with a formatted Indian mobile number entered, enabling OTP dispatch.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 435 px` (`x=440..999, y=262..696`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`.
- **Colors, Typography & Spacing:**
  - Input value: `+91 98765 43210` in dark text (`#353241`).
  - Primary CTA (`Send Code`): Active `#18171D` fill, `#FFFFFF` text, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - Populated phone input (`+91 98765 43210`).
  - `Send Code` button (enabled).
  - `Use Email` toggle remains available.
- **Images, Icons & Assets:**
  - Identical to `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`.
- **Interactive Elements:**
  - Clicking `Send Code` requests SMS OTP and advances flow.
- **Validation, Loading, Success & Error States:**
  - **Active state shown.**
  - **Missing:** Loading spinner during SMS dispatch; SMS delivery failure / invalid phone error.
- **Navigation Destination:**
  - Clicking `Send Code` -> `3e — OTP Verification — ACC-004`.
- **Reusable Components:**
  - Identical to `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`.

---

### 6. `3b — Continue with Email (Existing Account) — ACC-001`
- **Original Frame Name:** `3b — Continue with Email (Existing Account) — ACC-001`
- **Purpose:** Password entry screen shown when the submitted email matches an existing `Creators.app` account.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 458 px` (`x=440..999, y=251..708`).
  - Stronger dimmed/blurred background (`#FDFDFD` / `#ECECEC`) than `3a`.
  - Vertical stack: Top-left `←` back icon -> Email summary chip (`462 × 56 px`) -> Left-aligned heading (`Enter your password`) + subtitle (`Welcome back! Enter your password to continue.`) -> Password input (`462 × 56 px`) with right eye icon -> Right-aligned `Forgot password?` link -> Disabled `Log In` button (`462 × 48 px`).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred background landing navbar; inside modal: top-left `←` back arrow and inline `Edit` action on email chip.
- **Colors, Typography & Spacing:**
  - Email chip surface: Warm beige-gray `#F1F0EC`, `462 × 56 px`, rounded corners; displays `aanya@example.com` (left) and bold `Edit` button (right).
  - Heading: `Enter your password` (left-aligned, semi-bold dark).
  - Subtitle: `Welcome back! Enter your password to continue.` (left-aligned, `#686570`).
  - Password input: `56 px` height, placeholder `Enter your password`, `#E2E0E6` border, right-aligned visibility toggle icon (eye).
  - Helper link: `Forgot password?` (bold dark `#18171D`, right-aligned).
  - Primary CTA (`Log In`): Disabled `#E5E5E8`, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - `←` Back icon button.
  - `Edit` inline button inside email chip.
  - Password input (`type="password"`) with visibility toggle button.
  - `Forgot password?` link button.
  - `Log In` submit button (disabled).
- **Images, Icons & Assets:**
  - Left arrow (`←`) icon.
  - Eye outline icon (password visibility toggle).
- **Interactive Elements:**
  - `←` Back button, `Edit` button, Password field, Eye toggle, `Forgot password?` link, `Log In` button.
- **Validation, Loading, Success & Error States:**
  - **Empty/Disabled state shown.**
  - **Missing:** Incorrect password error banner/inline message, account lockout warning, loading state on `Log In`.
- **Navigation Destination:**
  - Typing password -> `3b — Continue with Email (Existing Account) — Filled (Active)`.
  - Clicking `←` or `Edit` -> `3a — Sign In or Sign Up (Creator) — Filled (Active)` (or empty `3a`).
  - Clicking `Forgot password?` -> **Missing in Batch 1** (likely `3d` frame).
- **Reusable Components:**
  - `AuthModalCard`, `ModalBackButton`, `EmailSummaryChip`, `PasswordInput`, `PrimaryButton`, `BlurredLandingBackdrop`.

---

### 7. `3b — Continue with Email (Existing Account) — Filled (Active)`
- **Original Frame Name:** `3b — Continue with Email (Existing Account) — Filled (Active)`
- **Purpose:** Active/filled state of existing-account password login, enabling user sign-in.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 458 px` (`x=440..999, y=251..708`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3b — Continue with Email (Existing Account) — ACC-001`.
- **Colors, Typography & Spacing:**
  - Password input shows masked dots (`........`).
  - Primary CTA (`Log In`): Active `#18171D` fill, `#FFFFFF` text, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - Masked password input (`........`), eye toggle, `Edit`, `←`, `Forgot password?`, active `Log In` button.
- **Images, Icons & Assets:**
  - Identical to `3b — Continue with Email (Existing Account) — ACC-001`.
- **Interactive Elements:**
  - Clicking `Log In` authenticates existing user.
  - Clicking eye icon toggles masked/plain-text password *(unshown state)*.
- **Validation, Loading, Success & Error States:**
  - **Active state shown.**
  - **Missing:** Wrong password error state, loading spinner, post-login success redirect.
- **Navigation Destination:**
  - Clicking `Log In` -> Authenticated Creator dashboard / onboarding / booking workspace (**Not in Batch 1 — Uncertain**).
- **Reusable Components:**
  - Identical to `3b — Continue with Email (Existing Account) — ACC-001`.

---

### 8. `3c — Continue with Email (New Account) — ACC-001`
- **Original Frame Name:** `3c — Continue with Email (New Account) — ACC-001`
- **Purpose:** Password creation screen shown when the submitted email is not yet registered on `Creators.app`.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 453 px` (`x=440..999, y=267..719`).
  - Nearly identical layout to `3b`, replacing `Forgot password?` with a password-requirements helper caption below the password field.
- **Header, Sidebar, Footer & Navigation:**
  - Blurred background landing navbar; inside modal: `←` back arrow and `Edit` on email chip.
- **Colors, Typography & Spacing:**
  - Email chip (`#F1F0EC`, `462 × 56 px`): displays `new.creator@example.com` + `Edit`.
  - Heading: `Create a password`.
  - Subtitle: `You're creating a new Creators.app account.`.
  - Password input: Placeholder `Create a password`, `56 px` height, right eye icon.
  - Helper text (left-aligned below input): `Use 8+ characters with a mix of letters, numbers & symbols.` (small muted gray `#686570`).
  - Primary CTA (`Create Account`): Disabled `#E5E5E8`, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - `←` Back button.
  - `Edit` button inside email chip.
  - Password input (`Create a password`) with visibility toggle.
  - `Create Account` submit button (disabled).
- **Images, Icons & Assets:**
  - Left arrow (`←`) icon, Eye outline icon.
- **Interactive Elements:**
  - `←` Back, `Edit`, Password input, Eye visibility toggle, `Create Account` button.
- **Validation, Loading, Success & Error States:**
  - **Empty/Disabled state shown.**
  - **Missing:** Real-time password strength indicator or rule checklist, weak password error message, loading state.
- **Navigation Destination:**
  - Typing valid password -> `3c — Continue with Email (New Account) — Filled (Active)`.
  - Clicking `←` or `Edit` -> Returns to `3a — Sign In or Sign Up (Creator)`.
- **Reusable Components:**
  - `AuthModalCard`, `ModalBackButton`, `EmailSummaryChip`, `PasswordInput`, `PrimaryButton`, `BlurredLandingBackdrop`.

---

### 9. `3c — Continue with Email (New Account) — Filled (Active)`
- **Original Frame Name:** `3c — Continue with Email (New Account) — Filled (Active)`
- **Purpose:** Active/filled state of new-account password creation once password criteria are satisfied.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 453 px` (`x=440..999, y=267..719`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3c — Continue with Email (New Account) — ACC-001`.
- **Colors, Typography & Spacing:**
  - Password input filled with masked dots (`........`).
  - Primary CTA (`Create Account`): Active `#18171D` fill, `#FFFFFF` text, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - Filled password input (`........`), eye toggle, active `Create Account` button.
- **Images, Icons & Assets:**
  - Identical to `3c — Continue with Email (New Account) — ACC-001`.
- **Interactive Elements:**
  - Clicking `Create Account` registers the new account.
- **Validation, Loading, Success & Error States:**
  - **Active state shown.** (Notice `8` masked dots matching `8+ characters` rule.)
  - **Missing:** Server error (e.g., race-condition duplicate email), loading state, whether email verification OTP (`3e`) is required after `Create Account` (**Uncertain**).
- **Navigation Destination:**
  - Clicking `Create Account` -> **Uncertain (Not in Batch 1):** Either `3e — OTP Verification` (if email OTP is used) or onboarding/profile setup screens in later batches.
- **Reusable Components:**
  - Identical to `3c — Continue with Email (New Account) — ACC-001`.

---

### 10. `3e — OTP Verification — ACC-004`
- **Original Frame Name:** `3e — OTP Verification — ACC-004`
- **Purpose:** Empty state of the 6-digit SMS OTP verification modal for confirming the user's phone number (`+91 98765 43210`).
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 386 px` (`x=440..999, y=287..672`).
  - Vertical stack: Top-left `←` back arrow -> Heading + subtitle (`We sent a 6-digit code to +91 98765 43210.`) -> Row of 6 equal square/near-square OTP digit inputs -> Centered resend timer line -> Disabled `Verify` button (`462 × 48 px`).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred background landing navbar; inside modal: `←` back arrow.
- **Colors, Typography & Spacing:**
  - Heading: `Enter verification code` (left-aligned, semi-bold dark).
  - Subtitle: `We sent a 6-digit code to +91 98765 43210.` (left-aligned, `#686570`).
  - OTP inputs: 6 boxes across `462 px` width; each `54 × 56 px`, `27 px` horizontal gap, `#FFFFFF` fill, `1px solid #E2E0E6` border, rounded corners.
  - Resend text (centered): `Didn't get a code? ` (muted gray) + `Resend in 00:30` (darker text).
  - Primary CTA (`Verify`): Disabled `#E5E5E8`, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - `←` Back button.
  - 6 single-digit OTP input cells.
  - `Resend in 00:30` countdown / resend trigger (once countdown hits `00:00`, state not shown).
  - `Verify` submit button (disabled).
- **Images, Icons & Assets:**
  - Left arrow (`←`) icon.
- **Interactive Elements:**
  - `←` Back arrow, 6 OTP digit inputs (auto-advance / paste expected in web UX, not annotated in Figma), `Verify` button, Resend timer/link.
- **Validation, Loading, Success & Error States:**
  - **Empty/Countdown state shown:** Countdown active at `00:30`, button disabled.
  - **Missing:** Active/clickable `Resend code` state (`00:00`), invalid/expired OTP error state, loading state during verification.
- **Navigation Destination:**
  - Entering 6 digits -> `3e — OTP Verification — Filled (Active)`.
  - Clicking `←` -> Returns to `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)`.
- **Reusable Components:**
  - `AuthModalCard`, `ModalBackButton`, `OtpInputGroup` (6-cell), `PrimaryButton`, `BlurredLandingBackdrop`.

---

### 11. `3e — OTP Verification — Filled (Active)`
- **Original Frame Name:** `3e — OTP Verification — Filled (Active)`
- **Purpose:** Active/filled state of 6-digit OTP verification once all 6 digits are populated, enabling code submission.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 386 px` (`x=440..999, y=287..672`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3e — OTP Verification — ACC-004`.
- **Colors, Typography & Spacing:**
  - OTP digits (`4`, `8`, `2`, `9`, `1`, `6`) centered inside each `54 × 56 px` box in dark regular/medium typography.
  - Primary CTA (`Verify`): Active `#18171D` fill, `#FFFFFF` text, `462 × 48 px`.
- **Buttons, Forms & Input Fields:**
  - 6 populated digit inputs (`4 8 2 9 1 6`), `Resend in 00:30` text, active `Verify` button.
- **Images, Icons & Assets:**
  - Left arrow (`←`) icon.
- **Interactive Elements:**
  - Clicking `Verify` submits the 6-digit OTP.
- **Validation, Loading, Success & Error States:**
  - **Filled/Active state shown.**
  - **Missing:** Error border/message on wrong OTP, loading spinner, verification success feedback.
- **Navigation Destination:**
  - Clicking `Verify` -> **Uncertain (Not in Batch 1):** Post-OTP onboarding, profile setup, or Creator dashboard.
- **Reusable Components:**
  - Identical to `3e — OTP Verification — ACC-004`.

---

## Batch 2: Screen-by-Screen Analysis

### 12. `3b-recovery-1 — Reset Password (Request) — ACC-006`
- **Original Frame Name:** `3b-recovery-1 — Reset Password (Request) — ACC-006`
- **Purpose:** Password recovery initiation modal allowing an existing user (who clicked `Forgot password?` on `3b`) to request a password reset email.
- **Layout Structure & Dimensions:**
  - Frame size: `1440 × 960 px`.
  - Modal Card: `560 × 346 px` (`x=440..999, y=251..596`), `~49 px` (`48 px`) horizontal inner padding (`462 px` content width).
  - Vertical stack: Top-left `←` back icon -> Read-only Email summary chip (`462 × 56 px`) -> Left-aligned heading (`Reset your password`) + subtitle (`We'll send a reset link to the email above.`) -> Primary CTA (`Send Reset Link`, `462 × 48 px`).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar (`Logo`, `Nav 1–4`, `Join as a Creator`) behind modal; inside modal: `←` back arrow and inline `Edit` action on the email chip. No close (`×`) button.
- **Colors, Typography & Spacing:**
  - Card: `#FFFFFF`, border `1px solid #E2E0E6`, blurred backdrop `#FDFDFD` / `#ECECEC`.
  - Email chip: `#F1F0EC`, displays `aanya@example.com` + bold `Edit`.
  - Heading: `Reset your password` (`#18171D`, semi-bold, left-aligned).
  - Subtitle: `We'll send a reset link to the email above.` (`#686570`, left-aligned).
  - Primary CTA: `#18171D` fill, `#FFFFFF` text (`Send Reset Link`).
- **Buttons, Forms & Input Fields:**
  - `←` Back icon button, `Edit` button inside email chip, `Send Reset Link` primary action button. No editable text input.
- **Images, Icons & Assets:**
  - Left arrow (`←`) icon.
- **Interactive Elements:**
  - `←`, `Edit`, `Send Reset Link`.
- **Validation, Loading, Success & Error States:**
  - **Ready state shown.** **Missing:** Loading state while sending reset email; delivery failure / rate-limit error.
- **Navigation Destination:**
  - `Send Reset Link` -> `3b-recovery-2 — Check Your Inbox — ACC-006`; `←` -> `3b — ACC-001`; `Edit` -> `3a`.
- **Reusable Components:**
  - `AuthModalShell`, `ModalBackButton`, `EmailSummaryChip`, `PrimaryActionButton`, `BlurredLandingBackdrop`.

---

### 13. `3b-recovery-2 — Check Your Inbox — ACC-006`
- **Original Frame Name:** `3b-recovery-2 — Check Your Inbox — ACC-006`
- **Purpose:** Confirmation modal informing the user that a password reset email has been dispatched, with options to return to login or resend the link.
- **Layout Structure & Dimensions:**
  - Frame size: `1440 × 960 px`; Modal Card: `560 × 386 px` (`x=440..999, y=251..636`), `~49 px` (`48 px`) horizontal padding (`462 px` content width).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar behind modal; `←` back arrow and `Edit` on email chip.
- **Colors, Typography & Spacing:**
  - Same card/chip/CTA styling as `3b-recovery-1` (`#FFFFFF`, `#F1F0EC`, `#18171D`).
  - Heading: `Check your inbox`; Subtitle: `We've sent a password reset link to aanya@example.com.`.
  - Bottom caption: `Didn't get it? Resend link` (left-aligned, `#686570` + interactive `Resend link`).
- **Buttons, Forms & Input Fields:**
  - `←`, `Edit`, `Back to Log In` primary button (`462 × 48 px`), `Resend link` inline text action.
- **Images, Icons & Assets:**
  - Left arrow (`←`) icon.
- **Interactive Elements:**
  - `←`, `Edit`, `Back to Log In`, `Resend link`.
- **Validation, Loading, Success & Error States:**
  - **Success/Confirmation state shown.** **Missing:** Resend cooldown timer / "Link resent" confirmation toast; email link target screen (`Set New Password`, **Missing**).
- **Navigation Destination:**
  - `Back to Log In` -> `3b — ACC-001`; `←` -> `3b-recovery-1`; `Edit` -> `3a`; `Resend link` -> Re-triggers reset email API.
- **Reusable Components:**
  - `AuthModalShell`, `ModalBackButton`, `EmailSummaryChip`, `PrimaryActionButton`, `BlurredLandingBackdrop`.

---

### 14. `3f — Profile Completion (Creator) — PRO-001`
- **Original Frame Name:** `3f — Profile Completion (Creator) — PRO-001`
- **Purpose:** Default/empty Creator onboarding modal to collect public display name (`First Name`, `Last Name`), unique `Username` (`creators.app/<username>`), and profile photo.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal Card: **`440 × 572 px`** (`x=500..939, y=237..808`), `358 px` input row width, `344 px` CTA width.
  - Stack: Centered heading (`Complete your profile`) + subtitle (`This is how fans will see you.`) -> Circular avatar upload (`+` badge) -> Two-column row (`First Name`, `Last Name`, `173 × 56 px` each, `12 px` gap) -> `Username` (`358 × 56 px`) -> URL preview (`creators.app/username`) -> Disabled `Continue` (`344 × 48 px`).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar behind modal; **no `←` arrow** and **no `×` button**.
- **Colors, Typography & Spacing:**
  - Card `#FFFFFF`, `1px solid #E2E0E6`; Avatar circle `#D9D9D9` + `#18171D` `+` badge; Disabled `Continue` `#E5E5E8` (`#9A9AA1` text).
- **Buttons, Forms & Input Fields:**
  - Circular avatar upload trigger (`+`), `First Name`, `Last Name`, `Username`, disabled `Continue`.
- **Images, Icons & Assets:**
  - Outline user silhouette icon, `+` icon badge.
- **Interactive Elements:**
  - Avatar click -> OS file picker -> `Crop Photo`; text inputs update URL preview and enable `Continue`.
- **Validation, Loading, Success & Error States:**
  - **Empty/Disabled state shown.** *(Error states added in Batch 3: `Error (Username Taken)` and `Upload Error (Invalid File)` / `-1`.)*
- **Navigation Destination:**
  - Avatar upload -> `3f — Crop Photo (After Upload)`; Filling fields -> `3f — Filled (Active)` / `PRO-002`.
- **Reusable Components:**
  - `AuthModalShell` (`440px` variant), `AvatarUploadControl`, `LabeledTextField`, `PrimaryActionButton`, `BlurredLandingBackdrop`.

---

### 15. `3f — Profile Completion (Creator) — Filled (Active)`
- **Original Frame Name:** `3f — Profile Completion (Creator) — Filled (Active)`
- **Purpose:** Active state of Creator Profile Completion once `First Name`, `Last Name`, and `Username` (`Aanya`, `Kapoor`, `aanya` -> `creators.app/aanya`) are filled without an uploaded photo.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 × 572 px` (`x=500..939, y=237..808`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3f — PRO-001`.
- **Colors, Typography & Spacing:**
  - Primary CTA (`Continue`): Active **`#18171D`** fill, `#FFFFFF` text (`344 × 48 px`). *(Note: `PRO-002` uses `#592EFF`; Batch 3 confirms photo is required before proceeding.)*
- **Buttons, Forms & Input Fields:**
  - Avatar upload (empty), populated `First Name`, `Last Name`, `Username`, active `Continue`.
- **Images, Icons & Assets:**
  - Same as `3f — PRO-001`.
- **Interactive Elements:**
  - Clicking `Continue` validates required photo (triggering `Upload Error -1` if missing) or advances if satisfied.
- **Validation, Loading, Success & Error States:**
  - **Filled/Active state shown.**
- **Navigation Destination:**
  - `Continue` -> `Upload Error (Invalid File)-1` (if no photo) or `3g` (if photo present).
- **Reusable Components:**
  - Identical to `3f — PRO-001`.

---

### 16. `3f — Profile Completion (Creator) — Crop Photo (After Upload)`
- **Original Frame Name:** `3f — Profile Completion (Creator) — Crop Photo (After Upload)`
- **Purpose:** Sub-modal allowing the Creator to pan/zoom and crop an uploaded photo into a circular avatar.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 × 647 px` (`x=500..939, y=160..806`).
  - Stack: `Crop your photo` + `For best results, use a PNG or JPG image at least 300 × 300px.` -> Square cropper (`~376 × 376 px`, `x=532..907`) with circular cutout -> Zoom slider -> `Cancel` + `Save Photo` (`#18171D`).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred backdrop (`#DEDEDE` edge); `Cancel` serves as dismissal.
- **Colors, Typography & Spacing:**
  - `#FFFFFF` card, dimmed outer mask + white circular crop outline, `#18171D` `Save Photo` button.
- **Buttons, Forms & Input Fields:**
  - Pan/drag crop canvas, zoom slider, `Cancel`, `Save Photo`.
- **Images, Icons & Assets:**
  - Uploaded photo, small/large image zoom icons.
- **Interactive Elements:**
  - Drag to pan, slide to zoom, `Cancel`, `Save Photo`.
- **Validation, Loading, Success & Error States:**
  - **Guidance copy shown:** Min `300 × 300px` PNG/JPG. *(Upload failure handled by `Crop Photo (Upload Failed)` in Batch 3.)*
- **Navigation Destination:**
  - `Cancel` -> Previous `3f` state; `Save Photo` -> `3f — PRO-002` (or `Upload Failed` on error).
- **Reusable Components:**
  - `AuthModalShell` (`440px`), `CircularImageCropper`, `ZoomSlider`, `PrimaryActionButton`, `BlurredLandingBackdrop`.

---

### 17. `3f — Profile Completion (Creator) — PRO-002`
- **Original Frame Name:** `3f — Profile Completion (Creator) — PRO-002`
- **Purpose:** Completed state of Profile Completion showing the saved circular avatar, `Replace Photo` link, populated fields (`Aanya`, `Kapoor`, `aanya`), and brand-purple `Continue` CTA.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 × 594 px` (`x=500..939, y=237..830`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3f — PRO-001`.
- **Colors, Typography & Spacing:**
  - Cropped circular avatar + underlined `Replace Photo` link; Primary CTA (`Continue`): **`#592EFF`** fill, `#FFFFFF` text (`344 × 48 px`, `x=548..891, y=749..796`).
- **Buttons, Forms & Input Fields:**
  - `Replace Photo` link, `First Name`, `Last Name`, `Username`, purple `Continue` button.
- **Images, Icons & Assets:**
  - Cropped circular Creator profile photo.
- **Interactive Elements:**
  - `Replace Photo` -> file picker -> `Crop Photo`; `Continue` -> submits profile.
- **Validation, Loading, Success & Error States:**
  - **Completed/Ready state shown.**
- **Navigation Destination:**
  - `Continue` -> `3g — Your Website (Preview + Customize) — New`.
- **Reusable Components:**
  - `AuthModalShell` (`440px`), `AvatarUploadControl` (filled), `LabeledTextField`, `PrimaryActionButton` (`#592EFF`), `BlurredLandingBackdrop`.

---

### 18. `3g — Your Website (Preview + Customize) — New`
- **Original Frame Name:** `3g — Your Website (Preview + Customize) — New`
- **Purpose:** Full-page onboarding step where the Creator previews their generated public microsite (`creators.app/aanya`) and customizes accent color and font before completing setup or skipping to the dashboard.
- **Layout Structure & Dimensions:**
  - `1440 × 1168 px` full-page `#FFFFFF` layout.
  - Header: `Here's your website` + `Preview and customize the look — you can always change this later.`.
  - Two-column split (`24 px` gap): Left `BrowserPreviewFrame` (`800 px`, `x=48..847`) + Right customization rail (`512 px`, `x=871..1382` with `Make it yours` card & 3-bullet value props card).
  - Bottom actions: `Complete Building the Website` (`264 × 64 px`, `#592EFF`) + `Skip to Dashboard` (`#FAFAF8`, `#E2E0E6` border, `64 px` height).
- **Header, Sidebar, Footer & Navigation:**
  - No global app navbar; left preview renders microsite mock nav (`Home`, `Exclusive`, `Log In`, `Join`, share icon).
- **Colors, Typography & Spacing:**
  - Color Swatches: **Purple** (`#592EFF`, selected with `#17171C` ring), **Charcoal** (`#000100`), **Orange** (`#FF4D00`), **Red** (`#E9281F`).
  - Font Picker: `#F1F0EC` rows (`#17171C` border on selected `Geist`; `#E2E0E6` on `Figtree`, `DM Sans`, `Urbanist`).
  - Preview shows `Maya Chen`, `Send Enquiry`, `Connect ⌄`, `Highlights`, `All`/`Members Only`/`Public` feed, `UPCOMING EVENT` (`Set Reminder`), and `Subscriptions` (`₹199/mo`, `₹599/mo`).
- **Buttons, Forms & Input Fields:**
  - 4 Color swatch buttons, 4 Font option buttons, `Complete Building the Website`, `Skip to Dashboard`.
- **Images, Icons & Assets:**
  - Cover/avatar images, feed placeholders, verified badge, value-prop icons.
- **Interactive Elements:**
  - Color/Font pickers update preview; bottom CTAs advance or skip.
- **Validation, Loading, Success & Error States:**
  - **Default (`Purple` + `Geist`) selected state shown.** **Missing:** Other theme previews, save loading/error states.
- **Navigation Destination:**
  - `Complete Building the Website` / `Skip to Dashboard` -> **Uncertain (Batches 4–5)**.
- **Reusable Components:**
  - `BrowserPreviewFrame`, `ColorSwatchPicker`, `FontFamilyPicker`, `FeatureHighlightList`, `CreatorMicrositePreview`, `PrimaryActionButton` (`#592EFF`), `SecondaryActionButton`.

---

## Final Consolidated Missing Information & Gaps (Across All 5 Batches)

1. **Missing Pre-Auth & Auth Frames:**
   - Frames `1*`, `2*`, `3d`, `ACC-002`, `ACC-003`, `ACC-005`, `Set New Password` (post-`3b-recovery-2`), Phone `3a` error, expired OTP (`3e`), OAuth failure, loading spinners, and mobile (`<768px`) views.
2. **Missing Bookings, Pricing, AI & Call Room Frames:**
   - `C1`–`C4`, `C6`–`C22`, `C24`, `C28`–`C31`, `C33`–`C35`, `C37`–`C47`: specifically the `Pricing` / Call Types setup tab, `Past calls` view, `Brands` tab & `Schedule a brand call` modal, AI Brand-Call Agent configuration & Zomato/Lenskart summary viewer (`View all >`), live Video/Voice Call Lobby & In-Call Room (`Join call` / `Open lobby` / `Join now`), `Upcoming` row `Details` drawer & `⋯` More menu popover, `Bulk Cancel` confirmation modal (`C49`), and the **Fan/Brand public booking page** (`creator.link/*`).
3. **Missing Other Sidebar Destinations:**
   - `Home` (only skeleton placeholder shown behind `C51`/`C51b`), `Messages`, `Analytics`, `Brands & Work`, `DM Automation`, `Scheduling Posts`, `Wallet & Earnings`, `Learn & Earn`.

---

## Batch 5: Screen-by-Screen Analysis

### 33. `Main`
- **Original Frame Name:** `Main`
- **Purpose:** Core Bookings management workspace (rendered without the `265 px` sidebar) displaying summary metrics, pending 1:1 call requests (`NEEDS YOUR RESPONSE`), upcoming scheduled calls (`UPCOMING`), next-call countdown card, and AI agent brand-call summary banner.
- **Layout Structure & Dimensions:**
  - Frame size: `1180 × 1024 px` (main content area only; corresponds to `1440 - 260` px).
  - Top Header: `Bookings` + subtitle `Manage 1:1 call requests from fans and brands, and your upcoming calls.` (left); `[calendar icon] Manage availability & Pricing` button (right).
  - Top KPI Row: 4 equal cards (`Total live streams`, `Total video calls`, `Total audio calls`, `Total bookings` — each displaying `1,000` and `+12 from last week` as placeholder stats).
  - Main Two-Column Body:
    - **Left Column (`~65%`):**
      - Header row: `NEEDS YOUR RESPONSE` (`2` pill) left; `Past calls ›` + `Unanswered requests expire after 48h, or 2h before the call` right.
      - Request Cards:
        1. `Priya Sharma` (`@priya.wellness · First-time booking`), `Video · 30 min`, `₹1,500`, `Respond in 22h` amber pill, `Thu, Oct 8 · 4:00 – 4:30 PM`, subtle tag `1 other request for this time · the first one you accept gets the slot`, `View details ›`, `Decline`, `Accept` (`#18171D`).
        2. `Rohan Mehta` (`@rohan.lifts · Booked 2 calls before`), `Voice · 15 min`, `₹800`, `Respond in 40h` amber pill, `Fri, Oct 9 · 11:00 – 11:15 AM`, `View details ›`, `Decline`, `Accept`.
      - `UPCOMING` (`3` pill) list card:
        1. `TODAY 5` (`#18171D` date tile) — `Kabir Singh` (`4:00 – 4:30 PM · Video · 30 min · ₹1,500`), `Starts in 2h 15m`, `⋯` menu.
        2. `WED 7` — `Ananya Rao` (`6:00 – 6:15 PM · Voice · 15 min · ₹800`), `Details` button, `⋯` menu.
        3. `SAT 10` — `Meera Iyer` (partially cropped at `y=1024` bottom edge).
    - **Right Column (`~35%`):**
      - Dark `Next call` card (`#18171D`): `Next call` pill + `in 2h 15m`, `K` `Kabir Singh` (`Today · 4:00 PM · Video · 30 min`), disabled dark-gray button `Opens at 3:50 PM`, caption `You can join 10 minutes before the call.`.
      - AI Brand-Agent Banner Card (`1px solid #E2E0E6`): Sparkle/AI icon + `Your AI agent spoke with 2 brands — Zomato and Lenskart` + `View all ›`.
- **Header, Sidebar, Footer & Navigation:**
  - Sidebar omitted in this standalone `1180×1024` frame (present in `C32`, `C48`–`C50`).
- **Colors, Typography & Spacing:**
  - `#FFFFFF` canvas, `#18171D` primary dark cards/CTAs, `#FFF4E5` / `#B06810` `Respond in 22h` pills, `#F5F6F9` metric inner boxes & conflict notice, green trend text (`+12 from last week`).
- **Buttons, Forms & Input Fields:**
  - `Manage availability & Pricing`, `Past calls ›`, `View details ›`, `Decline`, `Accept`, `Details`, `⋯`, `Opens at 3:50 PM` (disabled), `View all ›`.
- **Images, Icons & Assets:**
  - Sparkle/AI icon, video/phone/calendar/clock/trend icons, user photo avatars (`Priya`, `Rohan`, `Kabir`, `Ananya`), broadcast metric icons.
- **Interactive Elements:**
  - Navigate to Availability/Pricing (`C5`), open Request Details (`C23`), Decline (`C36`), Accept request, view Past Calls, open AI Brand-Agent summaries (`View all ›`).
- **Validation, Loading, Success & Error States:**
  - **Default populated state shown** (KPI cards contain repeated placeholder `1,000` values).
- **Navigation Destination:**
  - `Manage availability & Pricing` -> `C5`; `View details ›` -> `C23`; `Decline` -> `C36`; `View all ›` -> AI Brand-Agent summaries (**Missing**).
- **Reusable Components:**
  - `StatMetricCard`, `CallRequestCard`, `UpcomingCallRow`, `NextCallCountdownWidget`, `AiAgentSummaryBanner`.

---

### 34. `C23 — Calls_ View details · Fan request (Side panel)`
- **Original Frame Name:** `C23 — Calls_ View details · Fan request (Side panel)`
- **Purpose:** Slide-over right detail drawer inspecting a Fan's 1:1 call request (`Priya Sharma`), payment escrow terms, competing slot requests, and full fan message before accepting or declining.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Left `CreatorAppShell` + dimmed Bookings workspace (`rgba(0,0,0,0.40)` scrim) showing `Brands | Fans` segmented toggle behind drawer.
  - Right Slide-Over Drawer: **`500 × 1024 px`** (`x=940..1439`), `#FFFFFF` surface:
    - Header: `P` avatar + `Priya Sharma`, `@priya.wellness · Fan since Aug 2026`, pills `First-time booking` & `Respond in 22h`, top-right `×` close button.
    - Metadata Rows:
      - `Call`: `Video call · 30 min`
      - `When`: `Thu, Oct 8 · 4:00 – 4:30 PM IST` + `1 other request for this time — the first one you accept gets the slot`
      - `Payment`: `₹1,500 paid` + `Held safely until you accept. Refunded to Priya automatically if you decline.`
    - `Message from Priya` card (`#F5F6F9`): *"Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit."*
    - Sticky Footer: `Decline` (outlined **`#D94848`** red border & text) + `Accept` (`#18171D` fill, `#FFFFFF` text).
- **Header, Sidebar, Footer & Navigation:**
  - Drawer `×` close button; sticky footer actions.
- **Colors, Typography & Spacing:**
  - Red outlined `Decline` button (`#D94848` border/text), `#FFF4E5` / `#B06810` `Respond in 22h` pill, `#F5F6F9` message card.
- **Buttons, Forms & Input Fields:**
  - `×`, `Decline`, `Accept`.
- **Images, Icons & Assets:**
  - `P` monogram avatar, video/calendar/wallet icons, close `×`.
- **Interactive Elements:**
  - Close drawer, `Decline` (opens `C36`), `Accept` (confirms booking & refunds/rejects competing slot request).
- **Validation, Loading, Success & Error States:**
  - **Detail view shown.** **Missing:** Loading state on `Accept`.
- **Navigation Destination:**
  - `Decline` -> `C36 — Calls_ Decline · Fan (Modal)`; `×` -> Closes drawer (`Main`).
- **Reusable Components:**
  - `SlideOverDrawer` (`500px`), `CreatorAppShell`, `StatusBadgePill`, `PrimaryActionButton`.

---

### 35. `C36 — Calls_ Decline · Fan (Modal)`
- **Original Frame Name:** `C36 — Calls_ Decline · Fan (Modal)`
- **Purpose:** Confirmation modal when declining a Fan's call request (`Priya Sharma`), capturing decline reason, optional personal message, whether to send the Creator's booking link, and confirming automatic ₹1,500 refund.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Background workspace (dimmed `rgba(0,0,0,0.40)`) shows `Schedule a brand call` header button, `Brands | Fans` segmented toggle, and `Your booking link` (`creator.link/aisha`) right-rail card.
  - Centered Modal: **`560 × 542 px`** (`x=440..999, y=245..786`), `#FFFFFF` card with `×` close:
    - Header: `Decline Priya's request?` + `Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500` + `×`.
    - `Reason` chip group: `I'm not available then` (selected `#18171D`), `Not something I offer`, `Fully booked this week`, `Other`.
    - `Message for Priya (optional)` textarea (`0 / 300` character counter, placeholder `e.g. "So sorry Priya, I'm travelling that day — would love to chat another time!"`).
    - Checkbox (checked `#18171D`): `Send my booking link so Priya can pick another time` + caption `They'll see your open times for the next 30 days.`.
    - Refund Info Strip (`#F5F6F9`): `[wallet icon] Priya gets her ₹1,500 back automatically. The slot opens up for others.`.
    - Footer: `Cancel` (outlined) + `Decline request` (`#D94848` destructive red fill, `#FFFFFF` text).
- **Header, Sidebar, Footer & Navigation:**
  - `×` close and `Cancel` buttons.
- **Colors, Typography & Spacing:**
  - Destructive CTA `#D94848`; selected reason chip `#18171D`; info strip `#F5F6F9`.
- **Buttons, Forms & Input Fields:**
  - 4 single-select reason chips, 300-char textarea, booking-link checkbox, `Cancel`, `Decline request`, `×`.
- **Images, Icons & Assets:**
  - `×`, wallet icon, checkmark.
- **Interactive Elements:**
  - Select reason (`Other` may reveal/require note — unshown), type up to 300 chars, toggle booking-link checkbox, submit `Decline request`.
- **Validation, Loading, Success & Error States:**
  - **Pre-selected default reason state shown.** **Missing:** Loading spinner on `Decline request`, API refund failure state.
- **Navigation Destination:**
  - `Decline request` -> `C32 — Calls_ After Decline (Priya refunded)`.
  - `Cancel` / `×` -> Closes modal.
- **Reusable Components:**
  - `DashboardModalShell` (`560px`), `SelectableChipGroup`, `TextareaWithCounter` (`0/300`), `DestructiveActionButton` (`#D94848`).

---

### 36. `C32 — Calls_ After Decline (Priya refunded)`
- **Original Frame Name:** `C32 — Calls_ After Decline (Priya refunded)`
- **Purpose:** Post-decline confirmation state on the Bookings dashboard, removing Priya's request, surfacing summary metrics (`Needs your response: 03`, `Upcoming this week: 05`, `Earned from calls · Oct: ₹24,300`), and displaying a bottom green refund toast with `Undo`.
- **Layout Structure & Dimensions:**
  - `1440 × 1202 px`. `CreatorAppShell` sidebar (`265 px`) + `Main` workspace (`1180 px` area).
  - `NEEDS YOUR RESPONSE` count drops to `1` (`Rohan Mehta`, `Accept` button prefixed with `✓ Accept`); `UPCOMING 3` intact.
  - Right Rail adds 3 KPI cards above `Next call` & AI Agent card: `Needs your response` (`03`, `2 from fans · 2 from brands` — *note minor math inconsistency: 2+2=4 vs 03!*), `Upcoming this week` (`05`), `Earned from calls · Oct` (`₹24,300`, `+18% vs September`).
  - Bottom-Center Floating Toast (`348 × 41 px`, `#1A9E58` green): `✓ Request declined · Priya is refunded ₹1,500 · Undo`.
- **Header, Sidebar, Footer & Navigation:**
  - `CreatorAppShell` sidebar (`Bookings` active).
- **Colors, Typography & Spacing:**
  - Success toast `#1A9E58` fill, `#FFFFFF` text, underlined `Undo` link.
- **Buttons, Forms & Input Fields:**
  - Same workspace actions + `Undo` toast button.
- **Images, Icons & Assets:**
  - Checkmark icon in toast.
- **Interactive Elements:**
  - Clicking `Undo` within toast window presumably reverses the decline *(undo confirmation/timeout behavior not documented)*.
- **Validation, Loading, Success & Error States:**
  - **Success Toast state shown (`#1A9E58`).**
- **Navigation Destination:**
  - `Undo` -> Restores `Priya Sharma` request to `NEEDS YOUR RESPONSE`.
- **Reusable Components:**
  - `CreatorAppShell`, `ToastNotification` (`success` `#1A9E58` variant), `SummaryKpiMiniCard`.

---

### 37. `C48 — Calls_ Join window open (10 min before)`
- **Original Frame Name:** `C48 — Calls_ Join window open (10 min before)`
- **Purpose:** Bookings dashboard state during the 10-minute pre-call join window (`in 8 min` before `4:00 PM`), enabling lobby entry from both the right-rail `Next call` card and the `UPCOMING` row.
- **Layout Structure & Dimensions:**
  - `1440 × 1202 px`. `CreatorAppShell` + Bookings workspace (`Priya` & `Rohan` in `NEEDS YOUR RESPONSE 2`; `UPCOMING 3`).
  - Right `Next call` dark card updates: `in 8 min`, solid white **`Join call`** button (`#18171D` text), caption `Check your camera and mic in the lobby before Kabir joins.`.
  - `UPCOMING` row 1 (`Kabir Singh`) updates: Green status pill `Starts in 8 min` + `#18171D` `[video icon] Join` button + `⋯`.
- **Header, Sidebar, Footer & Navigation:**
  - `CreatorAppShell` sidebar.
- **Colors, Typography & Spacing:**
  - Soft green countdown pill (`#ECFDF3` / `#E9F7EF` approx, green text), white `Join call` button on `#18171D` card, `#18171D` `Join` button in row.
- **Buttons, Forms & Input Fields:**
  - `Join call`, `Join`, plus standard dashboard actions.
- **Images, Icons & Assets:**
  - Clock icon, video camera icon.
- **Interactive Elements:**
  - `Join call` / `Join` launches the camera/mic lobby before call start.
- **Validation, Loading, Success & Error States:**
  - **Pre-call lobby-open state shown (`<= 10 min`).**
- **Navigation Destination:**
  - `Join call` / `Join` -> Call Lobby / Video Room (**Missing**); if time reaches start -> `C50`.
- **Reusable Components:**
  - `CreatorAppShell`, `NextCallCountdownWidget` (`joinOpen` state), `UpcomingCallRow` (`joinOpen` state).

---

### 38. `C49 — Calls_ Upcoming call · More menu (⋯)`
- **Original Frame Name:** `C49 — Calls_ Upcoming call · More menu (⋯)`
- **Purpose:** Frame illustrating bulk upcoming-call cancellation action (`Cancel all upcoming calls`) below the `UPCOMING` list *(note: frame title references `More menu (⋯)`, though no `⋯` dropdown popover is visibly open; instead a centered red `Cancel all upcoming calls` button appears below the list)*.
- **Layout Structure & Dimensions:**
  - `1440 × 1202 px`. Same Bookings workspace (`Next call` at `in 2h 15m` / `Opens at 3:50 PM`), plus a centered `#D94848` red button `Cancel all upcoming calls` below the `UPCOMING 3` card.
- **Header, Sidebar, Footer & Navigation:**
  - `CreatorAppShell` sidebar.
- **Colors, Typography & Spacing:**
  - Destructive red CTA `#D94848`, `#FFFFFF` text.
- **Buttons, Forms & Input Fields:**
  - `Cancel all upcoming calls` button (plus `⋯` triggers on each row).
- **Images, Icons & Assets:**
  - Same as `Main`.
- **Interactive Elements:**
  - Clicking `Cancel all upcoming calls` (or `⋯` per-row actions) initiates cancellation/reschedule (**Confirmation modal not shown**).
- **Validation, Loading, Success & Error States:**
  - **Uncertain / Inconsistent:** Actual `⋯` menu options (e.g., `Reschedule`, `Cancel call`, `Copy link`) and bulk-cancel confirmation dialog are missing.
- **Navigation Destination:**
  - `Cancel all upcoming calls` -> Bulk cancellation confirmation modal (**Missing**).
- **Reusable Components:**
  - `CreatorAppShell`, `DestructiveActionButton` (`#D94848`).

---

### 39. `C50 — Calls_ Call has started (Join now)`
- **Original Frame Name:** `C50 — Calls_ Call has started (Join now)`
- **Purpose:** Urgent live-call state once the scheduled call start time has passed (`Started 2 min ago`), turning join controls red (`#D94848`) to prompt immediate entry.
- **Layout Structure & Dimensions:**
  - `1440 × 1202 px`. `CreatorAppShell` + Bookings workspace.
  - Right `Next call` dark card updates: `Live now` pill + `Started 2 min ago`, solid **`#D94848`** red **`Join now`** button, caption `Kabir is waiting for you.`.
  - `UPCOMING` row 1 (`Kabir Singh`) updates: Soft-red **`• Live`** pill (`#FDECEC` approx, red text) + **`#D94848`** `[video icon] Join now` button.
- **Header, Sidebar, Footer & Navigation:**
  - `CreatorAppShell` sidebar.
- **Colors, Typography & Spacing:**
  - Urgent live CTA `#D94848` (`#FFFFFF` text); soft red `• Live` status pill.
- **Buttons, Forms & Input Fields:**
  - Red `Join now` buttons (card + row).
- **Images, Icons & Assets:**
  - Video camera icon, red dot indicator.
- **Interactive Elements:**
  - Clicking `Join now` enters the active video call room immediately.
- **Validation, Loading, Success & Error States:**
  - **Live / Waiting state shown.** **Missing:** No-show / late-expiry state.
- **Navigation Destination:**
  - `Join now` -> Active Video/Voice Call Room (**Missing**).
- **Reusable Components:**
  - `CreatorAppShell`, `NextCallCountdownWidget` (`live` state), `UpcomingCallRow` (`live` state).

---

### 40. `C51 — Any page_ Upcoming call notification (10 min before)`
- **Original Frame Name:** `C51 — Any page_ Upcoming call notification (10 min before)`
- **Purpose:** Global non-blocking floating toast notification rendered over any dashboard page (`Home` skeleton shown: `Good afternoon, Aanya`) 10 minutes before a scheduled call, allowing the Creator to snooze (`Remind me in 5 min`) or enter the call lobby.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. `CreatorAppShell` (`Bookings` highlighted in sidebar, though main canvas shows `Home` greeting `Good afternoon, Aanya` + `Here's what's happening with your page today.` + 4 metric & 2 content skeleton cards).
  - Top-Right Floating Notification Card (`~360 px` wide, `x=1056..1415`, `#FFFFFF` fill, `1px solid #E2E0E6`, soft drop shadow):
    - Avatar `K` + `STARTS IN 10 MIN` (uppercase muted label) + `Your call with Kabir is coming up` + `Kabir Singh · Video · 30 min` + top-right `×` close.
    - Action Row: `Remind me in 5 min` (outlined button) + `[video icon] Open lobby` (`#18171D` primary button).
- **Header, Sidebar, Footer & Navigation:**
  - Persistent `CreatorAppShell` sidebar (`Bookings` still highlighted — minor mockup mismatch with `Good afternoon, Aanya` Home canvas).
- **Colors, Typography & Spacing:**
  - `#FFFFFF` toast card, `1px solid #E2E0E6`, `#18171D` CTA.
- **Buttons, Forms & Input Fields:**
  - `×` dismiss, `Remind me in 5 min`, `Open lobby`.
- **Images, Icons & Assets:**
  - `K` avatar circle, video icon, `×` close icon.
- **Interactive Elements:**
  - `Remind me in 5 min` snoozes notification for 5 minutes; `Open lobby` navigates to call lobby; `×` dismisses.
- **Validation, Loading, Success & Error States:**
  - **Pre-call alert state shown.**
- **Navigation Destination:**
  - `Open lobby` -> Video/Voice Call Lobby (**Missing**); snoozed -> re-triggers or transitions to `C51b` at call start.
- **Reusable Components:**
  - `CreatorAppShell`, `GlobalCallNotificationToast` (`upcoming` variant), `DashboardSkeletonPlaceholder`.

---

### 41. `C51b — Any page_ Call started notification`
- **Original Frame Name:** `C51b — Any page_ Call started notification`
- **Purpose:** Urgent global floating notification rendered over any dashboard page once the scheduled call starts and the caller (`Kabir`) is waiting.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Same `CreatorAppShell` + `Home` skeleton canvas as `C51`.
  - Top-Right Floating Notification Card (`~360 px` wide):
    - Avatar `K` + red **`● LIVE NOW`** badge + `Kabir is waiting — your call has started` + `Kabir Singh · Video · 30 min` + `×` close.
    - Action Row: `Dismiss` (outlined) + `[video icon] Join now` (`#D94848` red primary button).
- **Header, Sidebar, Footer & Navigation:**
  - Same as `C51`.
- **Colors, Typography & Spacing:**
  - Urgent `#D94848` red `● LIVE NOW` label and `Join now` CTA.
- **Buttons, Forms & Input Fields:**
  - `×`, `Dismiss`, `Join now`.
- **Images, Icons & Assets:**
  - `K` avatar, red status dot, video icon, `×`.
- **Interactive Elements:**
  - `Join now` opens live call immediately; `Dismiss` / `×` closes toast.
- **Validation, Loading, Success & Error States:**
  - **Live-alert state shown.**
- **Navigation Destination:**
  - `Join now` -> Active Video/Voice Call Room (**Missing**).
- **Reusable Components:**
  - `CreatorAppShell`, `GlobalCallNotificationToast` (`live` variant), `DashboardSkeletonPlaceholder`.

---

## Batch 4: Screen-by-Screen Analysis

### 27. `C0 (alt) — Bookings_ First-time intro (Hero + Get started)`
- **Original Frame Name:** `C0 (alt) — Bookings_ First-time intro (Hero + Get started)`
- **Purpose:** Empty/first-time Creator onboarding landing page inside the `Bookings` dashboard section, introducing paid 1:1 fan/brand calls and optional AI brand-call handling.
- **Layout Structure & Dimensions:**
  - Frame size: `1440 × 1024 px`.
  - Left Sidebar (`265 px` wide, `x=0..264`, `#F5F6F9` fill, `1px` right divider `#C0BEBC` approx) + Main Workspace (`x=266..1439`, `#FFFFFF` fill, padded container `x=306..1399`, `1094 px` content width).
  - Main Workspace Stack:
    1. Page Header: `Bookings` + subtitle `Get booked for 1:1 calls by fans and brands.`.
    2. Dark Promotional Hero Card (`1094 × 404 px`, `#18171D` fill, rounded corners): Left copy + `Set up bookings ↗` pill CTA + sub-note (`Takes about 3 minutes. Nothing goes live until you share your link.`); Right decorative concentric ring graphic with floating mock booking request card (`Priya Sharma`, `Video · 30 min · Thu 4:00 PM`, `₹1,500`, `Decline`, `Accept`) and floating pill (`Nike wants a collab call`).
    3. `GET STARTED` Checklist Card (`1094 px` wide, `1px solid #E2E0E6`): Header bar (`GET STARTED · 2 STEPS + 2 s OPTIONAL`, right progress indicator `— — 0 of 2 done`) -> Two-column step grid:
       - Step 1: Badge `1`, `Set your hours & prices`, description, dark CTA button `[calendar icon] Set hours & prices`.
       - Step 2: Badge `2`, `Let AI take brand calls` + `Optional` pill, description (`Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.`). *(No button shown inside Step 2 card in this state.)*
- **Header, Sidebar, Footer & Navigation:**
  - **Persistent Left Sidebar:**
    - Brand: Dark rounded square + `Creators.app`.
    - `YOUR WEBSITE`: Card showing `AK` avatar + `creators.app/aanya` + `>`.
    - `OVERVIEW`: `Home`, `Bookings` (active card), `Messages`, `Analytics`.
    - `MAIN`: `Brands & Work` (red badge `3` in `#E5484D`), `DM Automation`, `Scheduling Posts`.
    - `MORE`: `Wallet & Earnings`, `Learn & Earn`.
    - Bottom Profile Card: `KD` `Karina Dang` `karinadang.design@gmai` + up/down switcher chevrons.
  - No top bar or footer.
- **Colors, Typography & Spacing:**
  - Sidebar bg: `#F5F6F9`; Main bg: `#FFFFFF`; Hero banner: `#18171D`; Badge: `#E5484D`.
  - White pill CTA (`Set up bookings ↗`): `#FFFFFF` fill, `#18171D` text; Step 1 CTA (`Set hours & prices`): `#18171D` fill, `#FFFFFF` text.
- **Buttons, Forms & Input Fields:**
  - Sidebar nav links, `creators.app/aanya` card, account switcher, `Set up bookings ↗`, `Set hours & prices`. (Preview `Decline`/`Accept` buttons inside the hero artwork are decorative.)
- **Images, Icons & Assets:**
  - Sidebar icons (home, calendar, chat, chart, handshake, lightning, gallery, wallet, book), `AK`/`KD` avatars, decorative concentric circles, floating booking-request illustration, `Priya Sharma` (`P`) avatar, collab handshake icon.
- **Interactive Elements:**
  - `Set up bookings ↗` and `Set hours & prices` both initiate the booking setup flow; sidebar navigation switches app sections.
- **Validation, Loading, Success & Error States:**
  - **0 of 2 progress state shown.** **Missing:** `1 of 2 done` / `2 of 2 done` states, Step 2 interactive button/trigger.
- **Navigation Destination:**
  - `Set up bookings ↗` / `Set hours & prices` -> `C5 — Calls_ Availability & pricing · Availability tab` (or preceding `C1`–`C4` pricing/call-type setup).
  - Step 2 (`Let AI take brand calls`) -> AI Agent setup screen (**Missing in Batches 1–4**).
- **Reusable Components:**
  - `CreatorAppShell` (`SidebarNav`, `WebsiteSwitcherCard`, `UserAccountMenu`), `PromoHeroBanner`, `OnboardingChecklistCard`.

---

### 28. `C5 — Calls_ Availability & pricing · Availability tab`
- **Original Frame Name:** `C5 — Calls_ Availability & pricing · Availability tab`
- **Purpose:** Default/saved view of the Creator's call availability configuration page, managing weekly recurring hours, timezone, unavailable date blocks, booking rules, and barter eligibility.
- **Layout Structure & Dimensions:**
  - Frame size: `1440 × 1024 px`.
  - Left Sidebar (`265 px`, `#F5F6F9`, includes `Learn & Earn`) + Main Content (`x=300..1399`, `1100 px` width).
  - Top Action Header: `← Bookings` back link -> `Availability` title + subtitle (`Set when people can book you, and what your calls cost.`) left; Timezone dropdown (`Asia/Kolkata (IST)`) + disabled `Save availability` button right.
  - Two-Column Body (`24 px` gap):
    - **Left Column (`716 px`, `x=300..1015`):** `Weekly hours` card containing:
      - Subtitle explaining fan/brand booking & AI agent hours inheritance.
      - 7 day rows (`Monday`–`Sunday`) with checkbox, day label, time-slot chips (`10:00 AM – 1:00 PM`, `3:00 – 6:00 PM`, etc.), `+` add-slot icon button, and `Copy` action (`Sunday` unchecked -> `Unavailable`).
      - Bottom `#F5F6F9` info notice banner with shield icon (*"Changes to your hours only apply to new bookings... unanswered requests expire after 48h or 2h before the call."*).
    - **Right Column (`360 px`, `x=1040..1399`):** Three stacked cards:
      1. `Unavailable days` (AI note: *"If your AI agent is on, it still takes brand calls."*): Existing block `OCT 15–18` `Travelling` (`Unavailable all day`) with `×` remove icon + `Add unavailable days` full-width button.
      2. `Booking rules`: `Break between calls` (`15 min`), `Notice before a booking` (`24 hours`), `Book up to` (`30 days ahead`), `Reset to recommended` link.
      3. `Barter collaborations`: Eligibility status (`Available to you — under 10,000 Instagram followers`) + AI boundary note (*"AI never takes a barter call, even if your AI agent is on."*).
  - **Floating Bottom-Right Pill Bar:** `Your booking page` `creator.link/aisha`, `Copy` outlined button, `Open ↗` `#18171D` button.
- **Header, Sidebar, Footer & Navigation:**
  - `CreatorAppShell` sidebar (`Bookings` active); `← Bookings` breadcrumb back button; floating booking-link bar at bottom-right.
- **Colors, Typography & Spacing:**
  - `Save availability`: Disabled `#E5E5E8`, `#9A9AA1` text (no unsaved changes).
  - Checked day checkboxes: `#18171D` fill with white checkmark; `Sunday` unchecked border `#E2E0E6`.
  - Notice banner: `#F5F6F9` fill; `Unavailable` block item: `#F5F6F9` / `#F1F0EC` fill.
- **Buttons, Forms & Input Fields:**
  - Timezone select, `Save availability` button, 7 day enable checkboxes, `+` add slot buttons, `Copy` row links, `×` unavailable-block delete button, `Add unavailable days` button, 3 rule `<select>` dropdowns, `Reset to recommended` button, floating `Copy` and `Open ↗` buttons.
- **Images, Icons & Assets:**
  - Globe icon, checkmarks, `+`, `×`, shield info icon, `Open ↗` arrow.
- **Interactive Elements:**
  - Toggle days, add/edit hours (`C25`), copy hours (`C26`), add/delete unavailable days (`C27`), adjust booking rules, copy/open public booking URL.
- **Validation, Loading, Success & Error States:**
  - **Clean/Saved state shown (`Save availability` disabled).** **Missing:** Saving spinner, saved confirmation toast, error states, `Pricing` tab view (referenced in frame name).
- **Navigation Destination:**
  - `← Bookings` -> `C0` / Bookings overview; `+` -> `C25`; `Copy` -> `C26`; `Add unavailable days` -> `C27`; `Open ↗` -> Public booking page (`creator.link/aisha`, missing).
- **Reusable Components:**
  - `CreatorAppShell`, `WeeklyHoursEditor`, `UnavailableDaysCard`, `BookingRulesCard`, `BarterEligibilityCard`, `FloatingBookingLinkBar`, `PrimaryActionButton`.

---

### 29. `C25 — Availability_ + Add hours (inline edit)`
- **Original Frame Name:** `C25 — Availability_ + Add hours (inline edit)`
- **Purpose:** Inline slot creation state when the Creator clicks `+` on `Monday` to append an additional time range (`7:00 PM – 9:00 PM`) with an open time-picker dropdown.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Same layout as `C5` (sidebar omits `Learn & Earn`; right column omits `Barter collaborations` card).
  - Inside `Monday` row: Existing slots (`10:00 AM – 1:00 PM`, `3:00 – 6:00 PM`) sit on line 1; a new inline edit row appears beneath with start-time select (`7:00 PM ⌄`), `-`, end-time select (`9:00 PM ⌄`), dark `#18171D` confirm (`✓`) button, and light gray cancel (`×`) button.
  - Overlapping popover menu under `7:00 PM` lists 30-minute increments: `6:00 PM` (greyed out with `In use` tag), `6:30 PM`, `7:00 PM` (highlighted `#F1F0EC` + `✓`), `7:30 PM`, `8:00 PM`, `8:30 PM`, and footer caption: *"Times already in your hours are greyed out."*
- **Header, Sidebar, Footer & Navigation:**
  - `CreatorAppShell` (`Learn & Earn` omitted); `← Bookings`; `Save availability` is now **active (`#18171D`)** reflecting pending edits.
- **Colors, Typography & Spacing:**
  - Active start-time trigger has `1px solid #18171D` focus/open border; dropdown menu has soft shadow and `#F1F0EC` selected row; `In use` helper text in muted gray.
- **Buttons, Forms & Input Fields:**
  - Start-time dropdown, End-time dropdown, inline `✓` confirm button, inline `×` cancel button, active `Save availability`.
- **Images, Icons & Assets:**
  - Checkmark, close `×`, chevron-down icons.
- **Interactive Elements:**
  - Selecting non-overlapping start/end times, confirming (`✓`) or discarding (`×`) inline slot, saving availability.
- **Validation, Loading, Success & Error States:**
  - **Conflict prevention shown:** `6:00 PM` marked `In use` and disabled. **Missing:** Invalid range (`end <= start`) error message.
- **Navigation Destination:**
  - `✓` / `×` -> Collapses inline editor back to `C5` row; `Save availability` -> Saves changes.
- **Reusable Components:**
  - `InlineTimeRangeEditor`, `TimeSlotDropdownMenu` (with `In use` conflict disabling), `CreatorAppShell`, `FloatingBookingLinkBar`.

---

### 30. `C26 — Availability_ Copy hours (Popover)`
- **Original Frame Name:** `C26 — Availability_ Copy hours (Popover)`
- **Purpose:** Popover triggered by clicking `Copy` on `Monday`, allowing the Creator to replicate Monday's time slots (`10:00 AM – 1:00 PM, 3:00 – 6:00 PM`) onto multiple selected weekdays.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Same base page as `C25` (`Save availability` `#18171D` active; `Learn & Earn` and `Barter` omitted).
  - Floating Popover anchored under Monday's `Copy` button (`Copy` label bolded):
    - Title: `Copy Monday's hours to` + subtitle `10:00 AM – 1:00 PM, 3:00 – 6:00 PM`.
    - Checklist of other 6 days (`Tuesday`–`Friday` checked by default; `Saturday`, `Sunday` unchecked, with `Sunday` showing `Turns it on` hint since Sunday is currently Unavailable).
    - Helper caption: `Replaces the hours on the days you pick.`
    - Footer buttons: `Cancel` (outlined) + `Copy to 4 days` (`#18171D` active, dynamic count!).
- **Header, Sidebar, Footer & Navigation:**
  - Same as `C25`.
- **Colors, Typography & Spacing:**
  - Popover: `#FFFFFF` surface, elevated drop shadow, rounded corners; checked checkboxes `#18171D`; primary CTA dynamically displays selected day count (`Copy to 4 days`).
- **Buttons, Forms & Input Fields:**
  - 6 day checkboxes (`Tuesday`–`Sunday`), `Cancel`, `Copy to 4 days` submit button.
- **Images, Icons & Assets:**
  - Checkbox checkmarks.
- **Interactive Elements:**
  - Toggling target days updates `Copy to N days` CTA label (or disables if 0 selected — *0-selected state unshown*).
- **Validation, Loading, Success & Error States:**
  - **Pre-selected weekdays state shown (`4 days`).**
- **Navigation Destination:**
  - `Copy to 4 days` -> Applies hours to `Tuesday`–`Friday` and closes popover -> leads to state seen in `C26b`.
- **Reusable Components:**
  - `CopyHoursPopover`, `CreatorAppShell`, `FloatingBookingLinkBar`.

---

### 31. `C26b — Availability_ Copy again (days already match)`
- **Original Frame Name:** `C26b — Availability_ Copy again (days already match)`
- **Purpose:** Smart duplicate-prevention state of the Copy Hours popover (shown after copying Monday's hours to Tue–Fri, then clicking `Copy` on `Tuesday`).
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Weekly hours table now reflects `10:00 AM – 1:00 PM` & `3:00 – 6:00 PM` across Monday–Friday (`Booking rules` footer link reads `Reset` instead of `Reset to recommended`).
  - Popover (`Copy Tuesday's hours to`):
    - Info callout box (`#F1F0EC`): `Mon, Wed, Thu and Fri already have these hours — nothing to copy there.`
    - `Monday`, `Wednesday`, `Thursday`, `Friday` rows are **disabled** (checked gray checkboxes, muted text, right tag `Same hours`).
    - `Saturday` (checked `#18171D`) and `Sunday` (unchecked, `Turns it on`) remain selectable.
    - Footer: `Cancel` + `Copy to Saturday` (singular day-name formatting when 1 day is selected!).
- **Header, Sidebar, Footer & Navigation:**
  - Same as `C25` / `C26`.
- **Colors, Typography & Spacing:**
  - Info callout: `#F1F0EC` / `#F5F6F9`; disabled rows: muted gray text + disabled checkbox `#D9D9D9` / `#C5C5C8`.
- **Buttons, Forms & Input Fields:**
  - Disabled matching-day checkboxes (`Monday`, `Wednesday`, `Thursday`, `Friday`), active checkboxes (`Saturday`, `Sunday`), `Cancel`, `Copy to Saturday`.
- **Images, Icons & Assets:**
  - Checkboxes (active & disabled states).
- **Interactive Elements:**
  - Prevents redundant overwrites by disabling already-matching days; dynamically formats CTA (`Copy to Saturday`).
- **Validation, Loading, Success & Error States:**
  - **Duplicate-hours detection state shown.** **Missing:** State when *all* other 6 days match (`nothing left to copy`).
- **Navigation Destination:**
  - `Copy to Saturday` / `Cancel` -> Closes popover, updates table.
- **Reusable Components:**
  - `CopyHoursPopover` (with `Same hours` disabled row state & smart CTA formatting), `CreatorAppShell`.

---

### 32. `C27 — Availability_ Add unavailable days (Modal)`
- **Original Frame Name:** `C27 — Availability_ Add unavailable days (Modal)`
- **Purpose:** Modal dialog allowing the Creator to block off a date or date range (`Tue, Oct 20 – Thu, Oct 22`) as unavailable, add an optional note, and preview existing booked-call conflicts before confirming.
- **Layout Structure & Dimensions:**
  - `1440 × 1024 px`. Background page is dimmed with a dark scrim (`#979799` over white -> `~40%` black opacity); note the background page behind the modal displays a pill tab bar (`Availability` + second tab) under the header and includes `Barter collaborations`.
  - Modal Card: **`560 × 793 px`** (`x=440..999, y=60..852`), rounded `#FFFFFF` card with top-right **`×` close button**.
  - Vertical stack inside modal:
    1. Header: `Add unavailable days` + subtitle `Pick the days you're not available. No one can book you on these days.` + `×`.
    2. Month Calendar Picker (`1px solid #E2E0E6` card): `< October 2026 >`, `Mo`–`Su` header, past/unavailable days muted (`1`–`11`, `15`–`18`), selected range **`20`**–**`22`** (`#18171D` rounded endpoint pills on `20` & `22`, `#E5E5E8` bridge on `21`), footer caption `Oct 15–18 is already unavailable (Travelling)`.
    3. Selected Summary Strip (`#F1F0EC` / `#F5F6F9`): `[calendar icon] Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable`.
    4. Optional Note Input: Label `Note for yourself (optional)`, input value `Goa shoot`.
    5. **Booked-Call Conflict Warning Banner (`#FFF4E5` fill):** `⚠ 2 booked calls fall on these days` (`#B06810` text), listing `Ananya Rao · Wed, Oct 21 · 6:00 PM · Voice` and `Mamaearth · Thu, Oct 22 · 2:00 PM · Video`, plus guidance: *"These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time."*
    6. Footer Row: `Cancel` (outlined) + `Add unavailable days` (`#18171D` primary button).
- **Header, Sidebar, Footer & Navigation:**
  - Modal has top-right `×` close button and `Cancel` button.
- **Colors, Typography & Spacing:**
  - Modal width `560 px` (matches Batch 1–3 auth modal width!).
  - Calendar range endpoints `#18171D` (`#FFFFFF` text), range middle `#E5E5E8`; Warning box `#FFF4E5` bg, `#B06810` accent text & `⚠` icon.
- **Buttons, Forms & Input Fields:**
  - `×` close button, `<` / `>` month arrows, calendar day buttons, `Note for yourself (optional)` text input (`Goa shoot`), `Cancel`, `Add unavailable days`.
- **Images, Icons & Assets:**
  - Close `×`, chevrons, calendar icon, `⚠` warning triangle.
- **Interactive Elements:**
  - Click start & end dates to select range (already-unavailable dates `Oct 15–18` are disabled), type optional note, review conflicts, confirm or cancel.
- **Validation, Loading, Success & Error States:**
  - **Conflict-warning state shown (`#FFF4E5`).** **Missing:** Empty-selection state (`Add unavailable days` disabled before picking dates?), loading state on submit.
- **Navigation Destination:**
  - `Add unavailable days` -> Appends `OCT 20–22 · Goa shoot` to `Unavailable days` card on `C5` and closes modal.
  - `Cancel` / `×` -> Closes modal without saving.
- **Reusable Components:**
  - `DashboardModalShell` (`560px` with `×` close & `rgba(0,0,0,0.4)` scrim), `DateRangeCalendarPicker`, `ConflictWarningBanner` (`#FFF4E5`), `LabeledTextField`, `SecondaryActionButton`, `PrimaryActionButton`.

---

## Batch 3: Screen-by-Screen Analysis

### 19. `3a — Sign In or Sign Up (Creator) — Error (Invalid Email)`
- **Original Frame Name:** `3a — Sign In or Sign Up (Creator) — Error (Invalid Email)`
- **Purpose:** Validation error state of the Creator Email Auth Modal when the user submits a malformed email address (`aanya.kapoor`).
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 px` wide (`x=440..999`), lighter `#FEFEFE` / `#F7F7F7` blurred backdrop.
  - Identical structure to `3a` Email, with modal height expanded slightly to accommodate the inline error message row between the email input and `Continue with Email`.
- **Header, Sidebar, Footer & Navigation:**
  - Same blurred landing navbar behind modal; no `←` or `×` inside modal.
- **Colors, Typography & Spacing:**
  - Email input border: `1px solid #DB332E` (error red); value `aanya.kapoor` in `#18171D`.
  - Error row: Small outline warning triangle (`⚠`) + `Please enter a valid email address.` in `#DB332E` (~`12–13 px`).
  - Primary CTA (`Continue with Email`): Remains `#18171D` active (errors appear on submit or blur while input is non-empty).
- **Buttons, Forms & Input Fields:**
  - Email input (error state), `Use Mobile Number` toggle, `Continue with Email` button, Google & Apple OAuth buttons.
- **Images, Icons & Assets:**
  - Checkerboard logo circle, phone outline icon, `⚠` warning triangle icon, Google `G` icon, Apple icon.
- **Interactive Elements:**
  - Editing the email input clears/re-validates the error; `Continue with Email` resubmits; `Use Mobile Number` switches to Phone mode.
- **Validation, Loading, Success & Error States:**
  - **Error state shown:** `Please enter a valid email address.`.
- **Navigation Destination:**
  - Correcting email & submitting -> `3b` (existing) or `3c` (new).
- **Reusable Components:**
  - `AuthModalShell`, `BrandAvatarPlaceholder`, `LabeledTextField` (`error` variant), `InlineErrorMessage`, `PrimaryActionButton`, `SocialAuthButton`, `BlurredLandingBackdrop`.

---

### 20. `3b — Continue with Email (Existing Account) — Error (Incorrect Password)`
- **Original Frame Name:** `3b — Continue with Email (Existing Account) — Error (Incorrect Password)`
- **Purpose:** Error state when an existing Creator submits an incorrect password on `3b`.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 481 px` (`x=440..999, y=251..731`, `+23 px` taller than default `3b`).
  - Inline error message sits directly below the password input and above `Forgot password?`.
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar; `←` back icon and `Edit` on email chip (`aanya@example.com`).
- **Colors, Typography & Spacing:**
  - Password input: `1px solid #DB332E` border, masked dots (`........`), eye visibility icon.
  - Error row: `⚠` + `Incorrect password. Try again or reset it.` in `#DB332E`.
  - `Forgot password?` right-aligned below error; `Log In` remains `#18171D` active.
- **Buttons, Forms & Input Fields:**
  - `←`, `Edit`, Password input (`error` state), Eye toggle, `Forgot password?`, `Log In`.
- **Images, Icons & Assets:**
  - `←` arrow, eye icon, `⚠` warning icon.
- **Interactive Elements:**
  - Re-typing password, clicking `Forgot password?` (highlighted directly in copy: *"or reset it"*), `←` / `Edit`, or `Log In`.
- **Validation, Loading, Success & Error States:**
  - **Error state shown:** `Incorrect password. Try again or reset it.`.
  - **Missing:** Account lockout / too-many-attempts state.
- **Navigation Destination:**
  - `Forgot password?` -> `3b-recovery-1 — Reset Password (Request) — ACC-006`.
  - Valid `Log In` -> Post-login destination (TBD).
- **Reusable Components:**
  - `AuthModalShell`, `ModalBackButton`, `EmailSummaryChip`, `PasswordField` (`error` variant), `InlineErrorMessage`, `PrimaryActionButton`, `BlurredLandingBackdrop`.

---

### 21. `3c — Continue with Email (New Account) — Error (Weak Password)`
- **Original Frame Name:** `3c — Continue with Email (New Account) — Error (Weak Password)`
- **Purpose:** Validation error state when a new Creator enters a password failing complexity rules (`weak123`).
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 453 px` (`x=440..999, y=267..719`).
  - The neutral helper text (`Use 8+ characters...`) is replaced in-place by the red error row (`1` line), keeping modal height identical (`453 px`).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar; `←` back icon and `Edit` on email chip (`new.creator@example.com`).
- **Colors, Typography & Spacing:**
  - Password input: `1px solid #DB332E` border, displays `weak123` in **plain text** (`#18171D`), eye icon on right.
  - Error row: `⚠` + `Password must be 8+ characters and include a letter, a number, and a symbol.` in `#DB332E`.
  - Primary CTA (`Create Account`): Disabled `#E5E5E8` (`#9A9AA1` text) — prevents submission until rules pass.
- **Buttons, Forms & Input Fields:**
  - `←`, `Edit`, Password input (`error` state), Eye toggle, disabled `Create Account`.
- **Images, Icons & Assets:**
  - `←` arrow, eye icon, `⚠` warning icon.
- **Interactive Elements:**
  - Editing password until 8+ chars + letter + number + symbol are met enables `Create Account`.
- **Validation, Loading, Success & Error States:**
  - **Error + Disabled CTA state shown:** Explicitly enumerates password policy (length >= 8, >= 1 letter, >= 1 number, >= 1 symbol).
- **Navigation Destination:**
  - Fixing password -> `3c — Continue with Email (New Account) — Filled (Active)`.
- **Reusable Components:**
  - `AuthModalShell`, `ModalBackButton`, `EmailSummaryChip`, `PasswordField` (`error` variant), `InlineErrorMessage`, `PrimaryActionButton`.

---

### 22. `3e — OTP Verification — Error (Incorrect Code)`
- **Original Frame Name:** `3e — OTP Verification — Error (Incorrect Code)`
- **Purpose:** Error state when the user submits an invalid 6-digit SMS verification code (`4 8 2 9 1 6`).
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `560 × 425 px` (`x=440..999, y=287..711`, `+39 px` taller than `ACC-004` to fit the error line below the OTP boxes).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar; `←` back icon inside modal.
- **Colors, Typography & Spacing:**
  - All 6 OTP boxes (`54 × 56 px`): `1px solid #DB332E` border, digits (`4`, `8`, `2`, `9`, `1`, `6`) rendered in `#DB332E`.
  - Error row (left-aligned below OTP boxes): `⚠` + `That code didn't match. Try again.` in `#DB332E`.
  - Resend line remains centered below error: `Didn't get a code? Resend in 00:30`.
  - `Verify` CTA remains `#18171D` active.
- **Buttons, Forms & Input Fields:**
  - `←`, 6-digit OTP input (`error` state), Resend timer, `Verify` button.
- **Images, Icons & Assets:**
  - `←` arrow, `⚠` warning icon.
- **Interactive Elements:**
  - Re-entering digits / pasting new code, waiting for resend timer, `Verify`, `←`.
- **Validation, Loading, Success & Error States:**
  - **Error state shown:** `That code didn't match. Try again.`.
  - **Missing:** Expired OTP message, max-attempts lockout state.
- **Navigation Destination:**
  - Valid code -> `3f` (new) or Dashboard (existing).
  - `←` -> `3a — Sign In or Sign Up via Phone (Creator)`.
- **Reusable Components:**
  - `AuthModalShell`, `ModalBackButton`, `OtpCodeInput` (`error` variant), `InlineErrorMessage`, `ResendTimerControl`, `PrimaryActionButton`.

---

### 23. `3f — Profile Completion (Creator) — Error (Username Taken)`
- **Original Frame Name:** `3f — Profile Completion (Creator) — Error (Username Taken)`
- **Purpose:** Validation error state when the chosen `Username` (`aanya`) is already registered, offering clickable available alternatives.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 × 622 px` (`x=500..939, y=237..858`, `+50 px` taller than `PRO-001` for error + suggestion chips).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar; no `←` or `×` inside modal.
- **Colors, Typography & Spacing:**
  - `Username` input (`aanya`): `1px solid #DB332E` border.
  - Error row: `⚠` + `This username is already taken.` in `#DB332E`.
  - Suggestion row: `Try:` label (`#686570`) + 3 clickable rounded suggestion pills (`#F4F4F7` fill, dark text): `aanya.kapoor`, `aanya_k`, `itsaanya`.
  - Live URL preview (`creators.app/aanya`) and `#18171D` active `Continue` button below. *(Note: Avatar is empty placeholder and `Continue` is `#18171D`, consistent with `3f — Filled (Active)`.)*
- **Buttons, Forms & Input Fields:**
  - Avatar upload, `First Name` (`Aanya`), `Last Name` (`Kapoor`), `Username` (`aanya`, error state), 3 suggestion pill buttons (`aanya.kapoor`, `aanya_k`, `itsaanya`), `Continue` button.
- **Images, Icons & Assets:**
  - Empty avatar placeholder + `+` badge, `⚠` warning icon.
- **Interactive Elements:**
  - Clicking any suggestion pill (`aanya.kapoor`, `aanya_k`, `itsaanya`) populates the `Username` field and updates `creators.app/<username>`.
- **Validation, Loading, Success & Error States:**
  - **Error + Suggestion Recovery state shown.**
- **Navigation Destination:**
  - Selecting an available username + photo -> `3f — PRO-002` -> `3g`.
- **Reusable Components:**
  - `AuthModalShell` (`440px`), `AvatarUploadControl`, `LabeledTextField` (`error` variant), `InlineErrorMessage`, `UsernameSuggestionPills` (new), `PrimaryActionButton`.

---

### 24. `3f — Profile Completion (Creator) — Upload Error (Invalid File)`
- **Original Frame Name:** `3f — Profile Completion (Creator) — Upload Error (Invalid File)`
- **Purpose:** Validation error state when the Creator selects a profile image exceeding the 5MB file size limit (or invalid format).
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 × 612 px` (`x=500..939, y=237..848`, `+40 px` taller than `PRO-001` for error row below avatar).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing navbar; no `←` or `×`.
- **Colors, Typography & Spacing:**
  - Avatar placeholder circle (`#D9D9D9`): Outlined with `1–2 px` **`#DB332E`** error ring; `+` badge retained at bottom-right.
  - Centered error row below avatar: `⚠` + `This file is too large. Please use a PNG or JPG under 5MB.` in `#DB332E`.
  - Fields populated (`Aanya`, `Kapoor`, `aanya`), URL preview `creators.app/aanya`.
  - Primary CTA (`Continue`): **`#8A8A94`** (muted mid-gray disabled fill, `#FFFFFF` text) — distinct from `#E5E5E8`.
- **Buttons, Forms & Input Fields:**
  - Avatar upload trigger (`error` state), `First Name`, `Last Name`, `Username`, disabled `Continue` (`#8A8A94`).
- **Images, Icons & Assets:**
  - Avatar silhouette + `+` badge, `⚠` warning icon.
- **Interactive Elements:**
  - Clicking avatar upload retries file selection with a valid PNG/JPG under 5MB.
- **Validation, Loading, Success & Error States:**
  - **File-size / type error state shown:** Explicitly enforces **`PNG or JPG under 5MB`**.
- **Navigation Destination:**
  - Selecting valid photo -> `3f — Profile Completion (Creator) — Crop Photo (After Upload)`.
- **Reusable Components:**
  - `AuthModalShell` (`440px`), `AvatarUploadControl` (`error` variant), `InlineErrorMessage`, `LabeledTextField`, `PrimaryActionButton` (`blocked/muted` variant).

---

### 25. `3f — Profile Completion (Creator) — Upload Error (Invalid File)-1`
- **Original Frame Name:** `3f — Profile Completion (Creator) — Upload Error (Invalid File)-1`
- **Purpose:** Required-field validation error state when the Creator attempts to proceed without uploading a profile photo *(note: Figma frame name carries `-1` duplicate suffix from `Upload Error (Invalid File)`)*.
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 × 612 px` (`x=500..939, y=237..848`).
- **Header, Sidebar, Footer & Navigation:**
  - Identical to `3f — Upload Error (Invalid File)`.
- **Colors, Typography & Spacing:**
  - Avatar placeholder circle: `#DB332E` red ring.
  - Centered error row below avatar: `⚠` + `A profile photo is required` in `#DB332E`.
  - `Continue` CTA: **`#8A8A94`** disabled state with `#FFFFFF` text.
- **Buttons, Forms & Input Fields:**
  - Identical to `3f — Upload Error (Invalid File)`.
- **Images, Icons & Assets:**
  - Avatar silhouette + `+` badge, `⚠` warning icon.
- **Interactive Elements:**
  - Clicking avatar circle opens file picker to upload required photo.
- **Validation, Loading, Success & Error States:**
  - **Required-photo error state shown:** Confirms profile photo is **mandatory** to complete `3f`.
- **Navigation Destination:**
  - Uploading valid photo -> `3f — Crop Photo (After Upload)` -> `3f — PRO-002`.
- **Reusable Components:**
  - Identical to `3f — Profile Completion (Creator) — Upload Error (Invalid File)`.

---

### 26. `3f — Profile Completion (Creator) — Crop Photo (Upload Failed)`
- **Original Frame Name:** `3f — Profile Completion (Creator) — Crop Photo (Upload Failed)`
- **Purpose:** Error state inside the photo-upload/crop sub-modal when saving/uploading the cropped photo fails (e.g., network interruption).
- **Layout Structure & Dimensions:**
  - `1440 × 960 px`; Modal `440 px` wide (`x=500..939, y=160..800`, `641 px` tall), stacked over the underlying `3f` modal (the bottom edge of the underlying `Continue` button peeks slightly behind the lower edge).
  - Vertical stack: Centered title (`Upload failed`) + centered subtitle (`Check your connection and try again.`) -> Large `#F1F0EC` rounded square error box (`~376 × 376 px`) containing a centered circular `#FFFFFF` badge with `⚠` icon and `Upload failed` caption -> Two-column footer row (`Cancel` ghost button left, `Try Again` `#18171D` primary button right).
- **Header, Sidebar, Footer & Navigation:**
  - Blurred landing backdrop; no `←` or `×` (`Cancel` dismisses sub-modal).
- **Colors, Typography & Spacing:**
  - Card: `#FFFFFF`.
  - Error box surface: `#F1F0EC` rounded square; centered circular `#FFFFFF` icon container with dark/neutral `⚠` triangle icon + `Upload failed` text.
  - `Cancel`: Transparent, `#686570` / `#353241` text.
  - `Try Again`: `#18171D` fill, `#FFFFFF` text.
- **Buttons, Forms & Input Fields:**
  - `Cancel` secondary/ghost button.
  - `Try Again` primary button.
- **Images, Icons & Assets:**
  - Circular white badge with `⚠` outline triangle icon.
- **Interactive Elements:**
  - `Cancel` aborts upload and returns to `3f` form.
  - `Try Again` retries the photo upload request.
- **Validation, Loading, Success & Error States:**
  - **Upload network failure state shown.**
  - **Missing:** Loading/progress indicator during retry.
- **Navigation Destination:**
  - `Cancel` -> Returns to `3f — Profile Completion (Creator)`.
  - `Try Again` (success) -> `3f — Profile Completion (Creator) — PRO-002`.
- **Reusable Components:**
  - `OnboardingModalShell` (`440px` stacked), `UploadFailurePlaceholder`, `SecondaryActionButton` (`Cancel`), `PrimaryActionButton` (`Try Again`).
