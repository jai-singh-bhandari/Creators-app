# Design System Specifications — PurpleMerit (Creators.app)

> **Status:** FINAL CONSOLIDATED DESIGN SYSTEM — All 5 Batches (**41 PNG frames**)
> **Note:** All hex colors and layout dimensions below are pixel-measured directly from Batches 1–5 PNG assets; exact font-family of the base shell and CSS box-shadow blurs remain marked *Uncertain / Pending Figma Inspection*.

---

## 1. Color Palette (Sampled Across All 5 Batches)

### Surfaces & Backgrounds
| Token Role | Hex Value | Observed Usage |
| :--- | :--- | :--- |
| `--bg-hero-canvas` | `#FAFAFA` | `Hero` frame background |
| `--bg-page` | `#FFFFFF` | `3g` full-page background |
| `--bg-card` | `#FFFFFF` | Auth/Onboarding modal card fill (`3a`–`3f`), `3g` cards, Secondary Hero CTA fill |
| `--bg-social-btn` | `#FAFAF8` | Google & Apple OAuth button background (`3a`), `Skip to Dashboard` button (`3g`) |
| `--bg-email-chip` | `#F1F0EC` | Read-only email summary container (`3b`, `3b-recovery-*`, `3c`), `3g` font selector rows, `3f — Crop Photo (Upload Failed)` placeholder, `C26b` info callout |
| `--bg-sidebar` | `#F5F6F9` | Dashboard left sidebar background (`C0`–`C27`) & `Weekly hours` bottom notice banner (`C5`–`C27`) |
| `--bg-hero-dark` | `#18171D` | `C0 (alt)` Bookings promo hero banner background |
| `--bg-pill-suggestion` | `#F4F4F7` | Clickable username suggestion pills (`3f — Error (Username Taken)`) |
| `--backdrop-scrim` | `rgba(0,0,0,0.40)` (`#979799` over `#FFFFFF`) | Dimmed dashboard modal overlay (`C27`) |
| `--bg-media-placeholder` | `#D9D9D9` | Lo-fi `IMAGE PLACEHOLDER` box (`Hero`), empty avatar placeholder (`3f`), `3g` post placeholders |
| `--backdrop-3a` | `#FEFEFE` / `#F7F7F7` | Lighter blurred landing overlay (`3a`) |
| `--backdrop-substep` | `#FDFDFD` / `#ECECEC` | Stronger blurred/dimmed landing overlay (`3b`, `3b-recovery-*`, `3c`, `3e`, `3f`) |
| `--backdrop-crop` | `#DEDEDE` (edge shadow) | Slightly darker dimmed backdrop during `3f — Crop Photo` |

### Text & Ink
| Token Role | Hex Value | Observed Usage |
| :--- | :--- | :--- |
| `--text-primary` | `#18171D` / `#353241` | Modal titles, input values, OTP digits, `Edit`, `Forgot password?` |
| `--text-secondary` | `#686570` / `#6C6C77` | Modal subtitles, mode toggles (`Use Mobile Number`), helper captions |
| `--text-placeholder` | `#919199` / `#ACACB3` | Input placeholders (`you@email.com`, `+91 00000 00000`, password) |
| `--text-disabled` | `#9A9AA1` | Disabled primary CTA label (`#E5E5E8` button state) |
| `--text-on-dark` | `#FFFFFF` | Active primary CTA label (`#18171D` button state) |

### Brand Accent & Selectable Microsite Themes (Added in Batch 2)
| Token Role | Hex Value | Observed Usage |
| :--- | :--- | :--- |
| `--brand-primary` | `#592EFF` | Primary brand purple (`3f — PRO-002` `Continue` CTA, `3g` `Complete Building the Website`, `3g` `Purple` swatch & preview CTAs) |
| `--theme-charcoal` | `#000100` | `3g` `Charcoal` microsite theme swatch |
| `--theme-orange` | `#FF4D00` | `3g` `Orange` microsite theme swatch |
| `--theme-red` | `#E9281F` | `3g` `Red` microsite theme swatch |

### Interactive & Borders
| Token Role | Hex Value | Observed Usage |
| :--- | :--- | :--- |
| `--btn-primary-active` | `#18171D` | Active neutral-dark submit buttons (`3a`–`3e`, `3b-recovery-*`, `3f — Filled (Active)`, `3f — Save Photo`, `3f — Try Again`) |
| `--btn-brand-active` | `#592EFF` | Active brand-purple submit buttons (`3f — PRO-002`, `3g` primary CTA) |
| `--btn-primary-disabled` | `#E5E5E8` | Disabled primary submit buttons (`3a`, `3b`, `3c`, `3e`, `3f — PRO-001`) |
| `--btn-blocked-muted` | `#8A8A94` | Muted-slate disabled `Continue` button (`#FFFFFF` text) during `3f` avatar upload/required-photo errors |
| `--btn-lofi-primary` | `#4D4D4D` | Lo-fi `Hero` `Get Started` button |
| `--border-default` | `#E2E0E6` | Modal outer 1px border, text inputs, OTP cells, OAuth buttons, `3g` cards & unselected font rows |
| `--border-selected` | `#17171C` | Active selection ring on `3g` Color swatch & border on selected `Geist` font row |
| `--divider-subtle` | `#F0EEEB` | Horizontal divider between email CTA and OAuth section (`3a`) |

### Semantic Error, Destructive, Warning & Success Tokens (Batches 3–5)
| Token Role | Hex Value | Observed Usage |
| :--- | :--- | :--- |
| `--color-error` | `#DB332E` | Form validation borders (`3a`, `3b`, `3c`, `3e` OTP boxes, `3f` username & avatar ring), inline `⚠` icon & error text |
| `--color-destructive-live` | `#D94848` | `C23` `Decline` outline/text, `C36` `Decline request` CTA, `C49` `Cancel all upcoming calls`, `C50`/`C51b` `Join now` & `● LIVE NOW` |
| `--color-badge-alert` | `#E5484D` | Sidebar notification counter pill (`Brands & Work` -> `3` in `C0`–`C51b`) |
| `--color-success` | `#1A9E58` | `C32` bottom-center refund toast (`Request declined · Priya is refunded ₹1,500 · Undo`), `Main`/`C32` `+12 from last week` trend |
| `--bg-pill-green` | `#EAFAF0` / `#EEFBF3` | `C48` `Starts in 8 min` status pill background (`#2E9260` text & clock icon) |
| `--bg-pill-live` | `#FBE8E8` / `#F8DDDD` | `C50` `• Live` status pill background (`#D94848` text & dot) |
| `--bg-warning` | `#FFF4E5` | `C27` booked-call conflict banner, `C23`/`Main` `Respond in 22h` amber countdown pills |
| `--text-warning` | `#B06810` | `C27` warning banner `⚠` icon & text, `Respond in 22h` text |

### Missing / Undefined Color Tokens (Final Gaps)
- Focus ring / active text input border color (aside from `C25` `#18171D` active dropdown trigger).
- Hover / pressed button states (for `#18171D`, `#592EFF`, `#D94848`, and `#F4F4F7` pills).
- Exact gradient stops for `3g`'s `UPCOMING EVENT` purple banner card.

---

## 2. Typography

> **Note:** Base app shell font family appears to be a clean geometric/neo-grotesque sans-serif (likely `Geist` or `Inter` — **Uncertain**). In Batch 2, `3g — Your Website (Preview + Customize)` explicitly enumerates four creator-selectable microsite font families: **`Geist`**, **`Figtree`**, **`DM Sans`**, and **`Urbanist`**.

| Role | Visual Characteristics (Observed) | Observed Context |
| :--- | :--- | :--- |
| **Hero Eyebrow** | Uppercase, small (~11–12px), wide tracking, medium gray | `PLACEHOLDER EYEBROW TEXT` (`Hero`) |
| **Hero Display H1** | Bold (~44–48px), tight line-height, centered | `Lo-Fi Dummy Headline Goes Here` (`Hero`) |
| **Hero Body** | Regular (~16–18px), centered, muted gray | Supporting copy (`Hero`) |
| **Modal Heading (Centered)** | Semi-bold (~20–22px), centered, `#18171D` | `Welcome to Creators.app` (`3a`) |
| **Modal Heading (Left)** | Semi-bold (~18–20px), left-aligned, `#18171D` | `Enter your password` (`3b`), `Create a password` (`3c`), `Enter verification code` (`3e`) |
| **Modal Subtitle** | Regular (~14px), `#686570` | `Please sign in or sign up below.`, `Welcome back!...`, `We sent a 6-digit code...` |
| **Input Label / Action** | Semi-bold (~14px), `#18171D` (label) / Medium (`#353241`) action | `Email`, `Mobile number`, `Use Mobile Number`, `Use Email`, `Edit`, `Forgot password?` |
| **Input Value / OTP Digit** | Regular/Medium (~15–16px; OTP digits ~18px centered) | `aanya@example.com`, `+91 98765 43210`, `4 8 2 9 1 6` |
| **Button Text** | Semi-bold (~14–15px) | `Continue with Email`, `Send Code`, `Log In`, `Create Account`, `Verify`, OAuth & Dashboard CTAs |
| **Helper / Timer Caption** | Regular (~12–13px), `#686570` / `#18171D` emphasis | Password rule (`3c`), `Didn't get a code? Resend in 00:30` (`3e`) |
| **Dashboard Page Title** | Bold (~24–28px), `#18171D` | `Bookings`, `Availability`, `Good afternoon, Aanya` (`C0`, `C5`, `Main`, `C51`) |
| **Dashboard Section Eyebrow** | Uppercase, semi-bold (~11–12px), tracked, `#686570` | `YOUR WEBSITE`, `OVERVIEW`, `MAIN`, `MORE`, `NEEDS YOUR RESPONSE`, `UPCOMING`, `STARTS IN 10 MIN` |
| **KPI / Currency Figure** | Bold (~22–28px), tabular numerals | `1,000` (`Main`), `03` / `05` / `₹24,300` (`C32`), `₹1,500` / `₹800` |

---

## 3. Layout, Spacing & Sizing Tokens

| Element | Measured Dimensions / Spacing | Notes |
| :--- | :--- | :--- |
| **Desktop Frame Width** | `1440 px` (`1180 px` content-only `Main`) | `1440 × 1331` (`Hero`), `1440 × 960` (`3a`–`3f`), `1440 × 1168` (`3g`), `1440 × 1024` / `1440 × 1202` (`C*`) |
| **Dashboard Left Sidebar** | `265 px` (`x=0..264`) | `#F5F6F9` surface + `1 px` right divider (`#C0BEBC` approx) |
| **Dashboard Content Area** | `1094–1180 px` | `1180 × 1024` standalone `Main`; `1100 px` (`x=300..1399`) inside `C5`–`C27` |
| **Dashboard 2-Col Split (`C5`–`C27`)** | Left `716 px` (`x=300..1015`) + Right `360 px` (`x=1040..1399`) | `24 px` column gap |
| **Right Slide-Over Drawer (`C23`)** | `500 × 1024 px` (`x=940..1439`) | Full-height right drawer over `rgba(0,0,0,0.40)` scrim |
| **Global Call Alert Toast (`C51`/`C51b`)** | `~360 px` wide (`x=1056..1415`) | Top-right floating notification card, `1px solid #E2E0E6` |
| **Bottom Undo Toast (`C32`)** | `348 × 41 px` | Bottom-center `#1A9E58` floating pill/bar |
| **Bookings Dark Hero (`C0 (alt)`)** | `1094 × 404 px` (`x=306..1399, y=118..521`) | `#18171D` surface, rounded corners |
| **Auth / Dashboard Modal Width** | `560 px` (`x=440..999`) | Centered horizontally (`3a`–`3e`, `3b-recovery-*`, `C27`, `C36`); heights `346 px` (`3b-recovery-1`) to `793 px` (`C27`) |
| **Onboarding Modal Width** | `440 px` (`x=500..939`) | Centered horizontally (`3f` variants); heights `572 px` (`PRO-001` / `Filled`), `594 px` (`PRO-002`), `647 px` (`Crop Photo`) |
| **Modal Horizontal Padding** | `~48–49 px` (`560px` card) / `~41–48 px` (`440px` card) | Yields `462 px` content width (`3a`–`3e`, `3b-recovery-*`) and `358 px` inputs / `344 px` CTA (`3f`) |
| **Modal Corner Radius** | Large (~`20–24 px` visually) | Applied to all `3a`–`3f` cards |
| **Modal Elevation** | Soft ambient drop shadow (~`12–16 px` spread visible outside card edge) | Exact CSS blur/offset **Uncertain** |
| **Text / Password Input Size** | `462 × 56 px` (`3a`–`3c`), `358 × 56 px` (`3f` Username), `173 × 56 px` (`3f` First/Last Name) | `1px solid #E2E0E6`, `12 px` gap between 2-col `3f` inputs, ~`8–10 px` radius |
| **Email Summary Chip** | `462 × 56 px` | `#F1F0EC` fill, ~`8–10 px` radius (`3b`, `3b-recovery-*`, `3c`) |
| **Primary Submit CTA** | `462 × 48 px` (`3a`–`3e`, `3b-recovery-*`), `344 × 48 px` (`3f`), `264 × 64 px` (`3g`) | ~`8–10 px` radius |
| **Social OAuth Buttons** | `462 × 42 px` | `12 px` vertical gap between Google and Apple |
| **Divider Gap (`3a`)** | `1 px` line `#F0EEEB` | ~`32 px` vertical spacing above and below |
| **OTP Digit Boxes (`3e`)** | `54 × 56 px` (×6 boxes) | `27 px` horizontal gap between boxes (`462 px` total width) |
| **Photo Cropper Viewport (`3f`)** | `~376 × 376 px` (`x=532..907`) | Square rounded container with circular cutout overlay |
| **`3g` Two-Column Split** | Left preview `800 px` (`x=48..847`) + Right panel `512 px` (`x=871..1382`) | `24 px` column gap |
| **Hero Media Placeholder** | `1000 × 460 px` | Centered (`x=220..1219`) |
| **Hero CTA Buttons** | `120 × 41 px` (`Get Started`), `132 × 41 px` (`Learn More`) | `10 px` horizontal gap |

---

## 4. Responsive & Accessibility Gaps (Final)
- **Mobile / Tablet Breakpoints:** All 41 provided frames are desktop (`1180`–`1440 px` wide). Mobile (`375 px` / `390 px`) responsive behavior for `AuthModalShell`, `OtpCodeInput`, `CreatorAppShell` sidebar drawer, `SlideOverDrawer` (`C23`), and `3g` split layout is **Not Documented**.
- **Contrast Observation:** Disabled `#E5E5E8` buttons use `#9A9AA1` text (standard disabled appearance); verify focus outlines (`focus-visible`) and screen-reader `aria-live` support for `InlineErrorMessage`, `ToastNotification` (`C32`), and `GlobalCallNotificationToast` (`C51`/`C51b`).
