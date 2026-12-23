# AGENT PROMPT: Driving School with Lesson Packages and Slot Booking

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside the project folder `driving-school/`. Write every file **inside this same folder**. Do not create another project folder.

```
driving-school/
├── AGENT_PROMPT.md     # this file (leave it)
├── README.md           # how to customise this theme (brand, colours, packages, WhatsApp)
├── index.html          # landing (hero, packages, course types, instructors, process, reviews, footer)
├── package.html        # package details (reads ?id=...) with syllabus and schedule options
├── book.html           # slot booking → student details → instructor/pickup → WhatsApp
├── policy.html         # privacy, terms, refund and safety policy (tabs)
└── assets/
    ├── CREDITS.md      # source + licence of every online image/video used
    ├── css/style.css   # design tokens (CSS variables), motion, animations
    ├── img/            # fallback SVGs, logo, favicon
    └── js/
        ├── config.js   # brand, WhatsApp number, fees, storage keys (EDIT HERE ONLY)
        ├── data.js     # packages, vehicles, instructors, schedule grid, FAQs
        ├── booking.js  # slot + package selection (shared module)
        ├── app.js      # landing/package UI (filters, comparison, counters)
        └── book.js     # booking form + WhatsApp message
```

## Goal
A disciplined, encouraging **driving school** site for Bangladesh: package cards (beginner, refresher, women-only batch, motorcycle, light-vehicle), a transparent syllabus, instructor profiles, vehicle types with transmission, and a **slot booking** flow that captures the student's batch preference, pickup point and preferred time window, then sends everything on WhatsApp. Lessons and licensing are handled manually; the site never claims a licence is guaranteed.

## Quality bar: this is a premium, sellable theme
This site is sold as a **commercial website theme**, so it must look and feel like a top template on a premium marketplace, not a quick demo.
- **Own visual identity.** Follow the design direction below exactly. It must not look like a generic Tailwind starter (no default blue, no everything-centred layouts, no same-size card grids everywhere). Use asymmetric layouts, overlapping elements, bold type moments and generous whitespace.
- **Design tokens in one place.** Put colours, fonts, radius and shadows in `tailwind.config` (inline `<script>` before the Tailwind CDN loads its config) **and** as CSS variables in `style.css`, so a buyer can rebrand the whole theme by changing a few values.
- **Typography.** Maximum two font families. Fluid sizes with `clamp()`. Tight letter-spacing on large headings, comfortable line-height (1.6–1.7) on body text, max ~70 characters per line.
- **Spacing and depth.** 8px spacing rhythm, consistent radius, layered soft shadows, subtle borders. Sections breathe (96–128px vertical padding on desktop).
- **States.** Every interactive element has hover, `focus-visible`, active and disabled states. Design empty, error, loading and success states too.
- **Micro-interactions.** A subtle dashes-on-road line that draws on scroll, staggered syllabus steps, a slot grid that lights up on selection, button press feedback, image fade-in, smooth drawer and accordion, animated toasts. Animate only `transform` and `opacity`, 150–600ms, custom easing (`cubic-bezier(.22,1,.36,1)`).
- **Mobile first.** Full-screen mobile menu with staggered links, sticky bottom action bar on package/book pages, 44px minimum tap targets, no horizontal scroll at 360px.
- **Real content.** No lorem ipsum. Real Bangladesh licence categories (non-professional/professional), realistic Dhaka batch times and fees (৳) with Bangladeshi grouping (`৳1,25,000`), factual safety wording.
- **Consistency.** Header, footer, drawer, WhatsApp bubble and toasts look and behave identically on every page.
- **SEO and sharing.** Unique `<title>` and meta description per page, Open Graph tags, favicon (SVG), and JSON-LD (`EducationalOrganization` + `Course`) structured data.
- **Accessibility.** WCAG AA contrast, semantic landmarks, `alt` text, `aria-label` on icon buttons, keyboard navigation, focus trap in drawer, `Esc` closes overlays, `aria-pressed` on slot buttons, respect `prefers-reduced-motion`.
- **Performance.** No heavy libraries. Lazy-load images, set `width`/`height` to avoid layout shift, size CDN images through URL parameters.

## Dual theme: light and dark (required)
Every page ships with **both a light and a dark theme** of equal quality. Neither may look like an afterthought.
- The palette in the design direction defines this theme's **default** mood. Design the other theme as a true counterpart with the same identity (same accent hues, tuned for contrast). It must not be a simple colour inversion.
- Tailwind `darkMode: 'class'` on `<html>`. All colours come from CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`, `--primary`, `--accent`, `--shadow` …) defined for `:root` and `.dark`, and mapped into `tailwind.config` colours, so components never hardcode a theme colour.
- **Theme toggle** in the navbar and mobile menu (sun/moon icon with a smooth rotate/morph animation). First visit follows `prefers-color-scheme`; the choice is saved in `localStorage` (`<prefix>.theme.v1`) and shared by all pages.
- **No flash:** a tiny inline script in `<head>` (before CSS paints) applies the saved/system theme class. Theme changes cross-fade colours in ~250ms (respect reduced motion).
- Check both themes for: AA contrast, night-driving hero imagery, glass panels, shadows, borders, the slot grid states (available/selected/full), form fields, focus rings, toasts, drawer, WhatsApp bubble, footer and the logo (light and dark variants).

## Tech rules (strict)
- Pure HTML, CSS, vanilla JavaScript. No frameworks, no build tools.
- Tailwind CSS via CDN: `https://cdn.tailwindcss.com` (configure theme tokens with `tailwind.config`).
- Lucide icons via CDN, pinned: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. Call `lucide.createIcons()` after every dynamic render.
- Google Fonts: "Bricolage Grotesque" or "Archivo" for headings, "Inter" for body, "Hind Siliguri" for Bangla words.
- Opens by double-clicking `index.html`, no server needed (no `fetch` of local JSON; data lives in JS files).
- Fully responsive (test at 360px, 768px, 1024px, 1440px).

## Proven patterns to reuse (reference themes)
Read `broadband-isp/` (plan compare + booking form) and `conference-event/` (schedule grid + registration) in this repo (branch `main`) for mechanics. **Learn the patterns, do not copy their look, copy or brand.**
- **One shared booking module** (an IIFE exposing `window.Booking = { setPackage, setSlot, setBatch, details, summary, validate, reset, onChange }`) so the sticky bar and the form stay in sync.
- **Event delegation with data attributes** (`data-package`, `data-slot`, `data-batch`, `data-reset`) on `document`, so dynamically rendered slots work.
- **Safe storage:** versioned keys (`ds.booking.v1`), every `localStorage` read/write wrapped in `try/catch`, parsed data validated before use.
- **Escape every string** inserted with `innerHTML` through an `esc()` helper.
- **Forms:** 16px input text on mobile, correct `type`/`inputmode`/`autocomplete`, inline errors in one error box that scrolls into view, a consent checkbox.
- **Overlays:** drawer/menu share one scrim, lock body scroll while open, return focus to the trigger, `Esc` closes the top one.

## Images and video assets (important)
- Use **copyright-free CDN assets** loaded straight from their source, never downloaded: Unsplash (`images.unsplash.com`), Pexels (`images.pexels.com`), Pixabay (`cdn.pixabay.com`). Avatars from Unsplash portraits or `i.pravatar.cc`.
- **Every asset must match its context.** Hero shows a learner in the driver's seat with an instructor beside them (or an empty training car with a dual-control note); instructors section shows friendly portraits; vehicle cards show a hatchback, a sedan and a motorcycle; safety section shows seatbelt/mirror checks. Avoid sports cars and racing imagery — this is a safety school.
- Add size parameters (`?w=900&q=80&auto=format&fit=crop`). Confirm each URL loads.
- Every `<img>` needs `alt`, `loading="lazy"` (except the hero), and an `onerror` fallback to a local SVG in `assets/img/`.
- List every asset in `assets/CREDITS.md` (URL, source, subject, licence).

## Design direction: "Steer"
- Mood: calm confidence, safety-first, modern. Asphalt `#141C22`, road-white `#F7F9FA`, signal amber `#F4B02A` (primary), lane green `#2E7D62`, steel `#4A5A66`, hairlines `#DFE6EA`.
- Motifs: a dashed centre-line divider, a round speed-limit-style badge for lesson counts, mirror/steering-wheel line icons, and a subtle perspective road grid in the hero.
- **Hero signature:** asymmetric split — left: headline, a "choose your batch" segmented control (Morning/Afternoon/Weekend) and a start CTA; right: a tilted photo card with a floating "12 lessons" badge and a mini progress ring.
- Package cards: clear lesson count, hours, vehicle type, price, inclusions list, and a "Most chosen" ribbon on one card only.

## Pages and functionality
### `index.html`
1. Navbar: Packages, Courses, Instructors, Process, Areas, Contact, theme toggle, "Book a slot" CTA.
2. Hero with the batch segmented control and two CTAs (See packages, Book a slot).
3. Package grid: Beginner (manual), Beginner (automatic), Refresher, Women-only batch, Motorcycle, Light vehicle/professional prep — each with lessons, hours, price, inclusions.
4. Comparison table (sticky first column) for the three main car packages.
5. Course types explainer: non-professional vs professional licence prep, theory class, road practice, night driving, parking, highway awareness.
6. **Syllabus timeline**: 8–10 milestones from cockpit drill to mock test, with what the student should be able to do after each.
7. Instructors: 4 cards with experience years, languages, specialties and an availability hint (not live).
8. Vehicles strip: hatchback manual, sedan automatic, motorcycle — with dual-control note.
9. Safety & policy strip: documents the student must bring, guardian consent for under-18, vehicle insurance note, no licence guarantee.
10. Reviews with star distribution, service areas (pickup points), FAQ accordion, big footer.

### `package.html?id=...`
- Unknown id → accessible not-found state.
- Hero: package name, lessons, hours per lesson, vehicle/transmission, price, "what's included / not included" and a slot-preview button.
- Syllabus for that package (checklist), lesson-by-lesson plan, eligibility notes.
- Upgrade/downgrade suggestions, related packages.
- Sticky mobile bar: price + "Book this package".

### `book.html`
- Step 1: package (pre-filled from `?package=` or the booking module).
- Step 2: batch + slot picker — a 7-day × 3-window grid with available/full states from `data.js`; keyboard operable, `aria-pressed`.
- Step 3: student details (name, phone, age, NID/DOB note, pickup point, guardian name if under 18), experience level, preferred instructor (optional), notes.
- Live summary card + sticky total bar.
- Validation with inline errors; consent to be contacted and an acknowledgement that documents are required on day one.
- Submit opens an encoded WhatsApp message; success screen shows the reference ID, chosen slot and "Save my details" (local only).
- No payment, no confirmed seat until the school replies on WhatsApp.

### `policy.html` and `README.md`
- `policy.html`: tabbed sections (Privacy, Terms, Refund & reschedule, Safety) linkable by hash (`policy.html#safety`).
- `README.md`: file structure, how to change brand/colours/fonts/WhatsApp, how to edit packages/slots/instructors/fees, how to set batch sizes, how to replace images, deploy notes.

## Data and config
```js
// data.js
packages: [{ id, name, batch, lessons, minutesPerLesson, vehicle, transmission,
             price, includes: [], excludes: [], level }]
instructors: [{ id, name, years, languages: [], specialties: [], photo }]
slots: [{ day, window, capacity, booked }]
pickupPoints: ["Dhanmondi", "Mirpur", ...]
faqs: [{ q, a }]
```
```js
// config.js — the owner edits only this
const CONFIG = {
  brand: { name: "YOUR DRIVING SCHOOL", tagline: "Learn once, drive safely" },
  refPrefix: "DS",
  whatsappNumber: "8801XXXXXXXXX",
  currency: "৳",
  booking: { batchSize: 3, maxAdvanceDays: 7, rescheduleHours: 24 },
  storageKeys: { booking: "ds.booking.v1", student: "ds.student.v1", theme: "ds.theme.v1" }
};
```
Never hardcode these values elsewhere. Read them everywhere through `CONFIG`.

## WhatsApp message shape
```text
🚗 DRIVING LESSON BOOKING — Ref: DS-...
👤 Name: ... · 📞 ... · 🎂 Age: ...
🎓 Package: ... · 🚙 Vehicle: ...
🗓️ Batch: ... · ⏰ Slot: ... · 📍 Pickup: ...
🧑‍🏫 Instructor preference: ...
📄 Experience: ... · Guardian: ...
📝 Note: ...
```
Only open `wa.me` after the visitor chooses to continue; skip blank optional fields; keep the encoded text under ~1,800 characters. Add a floating WhatsApp bubble on every page that never overlaps back-to-top, toasts or the sticky bar.

## Quality checklist
- [ ] All files inside `driving-school/`; works by opening `index.html`; no console errors.
- [ ] Slot grid shows available/full states, is keyboard operable, and blocks a full slot.
- [ ] No licence pass, job placement or fixed completion date is guaranteed anywhere.
- [ ] Under-18 guardian field appears and is required when age is under 18.
- [ ] Both themes polished; toggle saved across pages; no flash; system preference respected.
- [ ] Images match a safety-school context, load, and have fallbacks and credits.
- [ ] Meta, Open Graph, JSON-LD (`Course`), favicon, README and policy complete.
- [ ] Layout checked at 360px, 768px, 1024px, 1440px; no horizontal scroll.

## Output
Build in this order: `index.html` → `package.html` → `book.html` → `policy.html` → `README.md`. Write files in full (no TODO placeholders). Finish with a short guide to editing packages, slots, batch size, fees, contact details and WhatsApp.
