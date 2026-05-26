# Mercy in Action International (MIA) — Rebuild Spec

Reverse-engineered from the compiled bundle at `_mirror/index.js` (468KB) + `_mirror/index.css` (134KB).
Source filenames were preserved in the bundle as `data-loc` attributes, so component structure is exact.

- **Org:** Mercy in Action International — 501(c)3 Christian humanitarian nonprofit
- **HQ:** Jefferson, Ohio (founders based in Sun City West, Arizona)
- **Founded:** 2001 by Bob and Ruby Hoke
- **Fields served:** Kenya (Nairobi/Mathare Valley + Maasai bush), Serbia, Pakistan, USA (HQ)
- **Stack:** React 19 SPA + `wouter` routing, Tailwind (v4-style compiled CSS), Vite build

---

## 0. Global / App Shell

Render order (from `App.tsx`), top to bottom on every page:

1. **ScrollToTop** — on every route change, `window.scrollTo(0,0)`. No visible UI.
2. **EmergencyBanner** (dismissible) — fixed top, `z-60`, height 40px.
3. **Header** (fixed nav).
4. **`<main>`** with top padding `pt-[130px]` when banner visible, else `pt-[90px]` — holds the routed page.
5. **Footer**.
6. **FloatingDonateButton** (mobile only).

Providers wrapping everything: ErrorBoundary → ThemeProvider (`defaultTheme:"light"`, not switchable) → QueryClient → Toaster (sonner) → BannerProvider.

### Routes (wouter)

| Path | Component | Page |
|---|---|---|
| `/` | Home | Home |
| `/about` | About | About Us |
| `/kenya-mcdc` | KenyaMCDC | Kenya — MCDC |
| `/kenya-maasai` | KenyaMaasai | Kenya — Maasai |
| `/global-outreach` | GlobalOutreach | Global Outreach |
| `/give` | Give | Give |
| `/contact` | Contact | Contact |
| `/faith` | Faith | Our Faith |
| `/sponsor-a-child` | SponsorChild | Sponsor a Child |
| `/gospel` | Gospel | Are You Right With God? |
| `/404` + fallback | NotFound | 404 |

---

## 1. Color Palette (from compiled CSS)

Custom font properties (defined in `:root`):
- `--font-heading: "Playfair Display", Georgia, serif`
- `--font-body: "Inter", system-ui, sans-serif`

**No `@font-face` or `@import` in the CSS** — Playfair Display + Inter are loaded via `<link>` tags in `index.html` (Google Fonts). Headings use Playfair; body/labels/buttons use Inter. Weights observed: bold (700) headings, semibold/medium/normal body.

Brand hex colors (by usage frequency in CSS), used directly as Tailwind arbitrary values (`bg-[#...]`, `text-[#...]`):

| Hex | Role | Where |
|---|---|---|
| `#C9A84C` | **Primary gold / accent** | links, CTAs (`btn-gold`), gold-line dividers, stat numbers, active nav, icon circles |
| `#1A1A1A` | **Near-black / dark bg & text** | header, footer, dark sections, primary text |
| `#C0392B` | **Emergency red** | EmergencyBanner bg, flood-relief CTA strips |
| `#242424` | Dark card bg | MCDC "What We Provide" cards |
| `#B8963E` / `#B8973B` | Gold hover/darker | `btn-gold:hover`, sponsor button hover |
| `#F7F5F2` | **Cream / light section bg** | alternating light sections, form panel, tax box |
| `#E5E2DD` | Light border | check/address boxes |
| `#444` / `#555` | Body text grays | paragraph copy |
| `#888` | Muted gray | captions, "/month", secondary labels |
| `#DDD` | Input border | form fields |
| `#A93226` | (red variant) | minor |
| `#34322D`, `#858481`, `#3D3D3D`, `#F8F8F7`, `#1A1A19` | misc neutrals | scattered |
| `#FFFFFF` / `#000000` | white / black | base |

Note: the bundle also contains default Tailwind `oklch(...)` palette tokens (red/blue/slate) used ONLY by the 404 page and shadcn UI primitives — not part of the brand theme.

### Key reusable CSS classes (compiled)
- **`.btn-gold`**: `color:#1a1a1a; font-family:var(--font-body); text-transform:uppercase; letter-spacing:.08em; background:#c9a84c; border:2px solid #c9a84c; border-radius:.375rem; padding:.875rem 2rem`. Has a shimmer `:after` sweep; hover → `background:#b8963e`.
- `.btn-outline-white`, `.btn-secondary` — outline variants (used for secondary CTAs).
- `.gold-line` — small gold divider rule above headings.
- `.section-padding`, `.container` — layout helpers.
- `.ken-burns`, `.hero-animate-1..4`, `.animate-slide-down`, `.animate-gentle-pulse` — animations.

---

## 2. Asset Map

**CDN base** (`fe` in bundle): `https://d2xsxph8kpxj0f.cloudfront.net/310519663307809653/hwsRhCGeioT2WED9QXqjTY`
Most assets referenced as `` `${fe}/<filename>` ``. The 4 page-hero `.webp`s and child `.png`s use full URLs / `${fe}` too.

Local copies live in `client/public/media/` (already downloaded). **WARNING:** filenames containing spaces are stored URL-encoded with `%20` in the bundle (e.g. `Bob,%20Ruby%20and%20Mama%20Jane%20Nuthu_...webp`); these space-named files are NOT yet in `client/public/media` — re-download or rename.

| Bundle key | Filename | Used on (page / section) |
|---|---|---|
| `logo` | `mia-logo-white-cropped_25709e0e.png` | Header + Footer logo (white) |
| `heroVideo` | `hero-video_65797abe.mp4` | Home hero (bg video) |
| `heroPoster` | `hero-poster_84573ed5.webp` | Home hero video poster |
| `heroAbout` | `hero-about-YPnoHb8KuoXbhtVLHirgCx.webp` | About hero |
| `heroKenyaBush` | `hero-kenya-bush-iTY9nWrJCXFE2XAVGWtDfa.webp` | KenyaMaasai hero |
| `heroGive` | `hero-give-bEo6QeJES9ecR3Xqk3pmKP.webp` | Give hero + SponsorChild hero |
| `heroFaith` | `hero-faith-WiLFCfPeEPteH6WoJFxySg.webp` | Faith hero + Gospel hero |
| `mcdc` | `MCDC_d71b07fa.webp` | Home "Where We Serve" MCDC card + KenyaMCDC hero |
| `board` | `Board_2353ac73.webp` | About "Our Board" |
| `bobRubyMamaJane` | `Bob,%20Ruby%20and%20Mama%20Jane%20Nuthu_7c8dc216.webp` | About "Our Story" |
| `bobAndChurch` | `Bob%20and%20church_e8a08a6d.webp` | KenyaMaasai intro photo |
| `bomaMinistry` | `Boma%20Ministry_9e18df04.webp` | Home Maasai card; KenyaMaasai boma section + gallery + donation card; Give Maasai card |
| `girlsSchool` | `Girls%20school_4fddf1eb.webp` | KenyaMaasai girls' school + gallery + donation card; Give girls' school card |
| `girlsSchoolFood` | `Girls%20school%20food%20storage%20and%20cook_d192cd17.webp` | KenyaMaasai gallery |
| `bushLandscape` | `IMG_3580_a00ab74a.webp` | KenyaMaasai gallery |
| `bushMinistry` | `IMG_5150_ff686360.webp` | KenyaMaasai gallery |
| `maasai1` | `473626898_..._507718b8.webp` | KenyaMaasai "Bush Church Planting" donation card |
| `maasai2` | `474883819_..._16620f7c.webp` | (Maasai imagery) |
| `maasai3` | `514467386_..._0fd23000.webp` | (Maasai imagery) |
| `children1` | `IMG_0333_fd984421.webp` | MCDC "Life at MCDC" gallery |
| `children2` | `IMG_0340_a14e5c0c.webp` | MCDC gallery; Give "Elementary Sponsorship" card |
| `children3` | `IMG_0401_6e2ddba5.webp` | MCDC gallery + "Daily Feeding" card; Give & MCDC "MCDC Feeding Program" donation cards |
| `children4` | `IMG_0418_62819262.webp` | MCDC gallery + "Education" card |
| `children5` | `IMG_0438_43f4e94e.webp` | MCDC gallery |
| `children6` | `IMG_0466_147ce67a.webp` | MCDC gallery; **Contact hero** |
| `dormitory1` | `IMG_3870_4d6beb04.webp` | MCDC "Orphanage" card; Give "Full Dorm" card; MCDC "Dormitory Fund" donation card |
| `dormitory2` | `IMG_3878_986d0978.webp` | Give "MCDC Dormitory Fund" donation card |
| `campus1` | `IMG_3926_a1342262.webp` | MCDC gallery |
| `campus2` | `IMG_3929-2_25f6d5af.webp` | MCDC gallery |
| `mcdcBuilding` | `IMG_3417_264c5cb7.webp` | KenyaMCDC intro photo |
| `mcdcStudents1` | `IMG_6737_32742823.webp` | MCDC gallery |
| `mcdcStudents2` | `IMG_6748_1d8d12a5.webp` | MCDC gallery |
| `slums3` | `558988428_..._bc6d8fda.webp` | Give & MCDC "Flood Relief" donation cards |
| `universityScholarship` | `university%20scholarship_6d6a4803.webp` | Give "High School Sponsorship" card; MCDC "Breaking the Cycle" photo |
| `mehmoods` | `Mehmoods_23dc3421.webp` | GlobalOutreach Pakistan photo |
| `pakistan` | `Pakistan_95e91db6.webp` | Home Pakistan card; Give & GlobalOutreach "Pakistan Ministry" donation cards |
| `pakistan2` | `606059374_..._fbd3f966.webp` | (Pakistan imagery) |
| `pakistanOutreach1` | `att.DJPrsA5..._99e8eeb2.webp` | GlobalOutreach Pakistan gallery |
| `pakistanOutreach2` | `att.iZmiKB..._b35f0164.webp` | GlobalOutreach Pakistan gallery |
| `pakistanFamily` | `b6e4ca85-..._3e2bff7a.webp` | GlobalOutreach Pakistan gallery |
| `serbia1` | `Serbia%201_6cd8a61b.webp` | (Serbia imagery) |
| `serbia2` | `Serbia%202_17d3ab10.webp` | (Serbia imagery) |
| `serbiaChurch` | `Serbia%20church_76a5b1d2.webp` | Home Serbia card; GlobalOutreach hero + Serbia donation card; Give Serbia donation card |
| `serbiaCrowd` | `Serbia%20crowd_08d809aa.webp` | GlobalOutreach Serbia photo + gallery |
| `serbiaPastors` | `Serbia%20pastors_51d51a8a.webp` | (Serbia imagery) |
| `serbia` | `Serbia_5caf7c5e.webp` | (Serbia imagery) |
| `childAbigael` | `child-abigael-1788_a7dc2ed0.png` | SponsorChild — Abigael |
| `childFine` | `child-fine-1809_484fdd05.png` | SponsorChild — Fine |
| `childKeirot` | `child-keirot-1787_32a97b1d.png` | SponsorChild — Keirot |
| `childKylan` | `child-kylan-1785_26e403b9.png` | SponsorChild — Kylan |
| `childJackline` | `child-jackline-1427_25d8667d.png` | SponsorChild — Jackline |
| `childBlessing` | `child-blessing-1690_78b3cf09.png` | SponsorChild — Blessing |
| `childDaniel` | `child-daniel-1686_01234cba.png` | SponsorChild — Daniel |
| `childJayden` | `child-jayden-1685_a9521785.png` | SponsorChild — Jayden |

(`Untitleddesign-...png` is present in `media/` but not referenced in the bundle — likely a favicon/og image; verify.)

---

## 3. Donations — STRIPE (real integration)

Donating is handled entirely by **Stripe hosted payment links / Payment Buttons** (`donate.stripe.com/...` and `buy.stripe.com/...`). There is **no embedded checkout, no Donorbox/PayPal, no preset amount UI** — every "donate/give/sponsor" button is an `<a target="_blank" rel="noopener noreferrer">` to a Stripe URL. Amounts ($25/$35/$50) are configured on the Stripe side; the site only displays them as text. The `we` config object maps causes → links:

| Key | Stripe URL | Used for |
|---|---|---|
| `general` | `https://donate.stripe.com/7sI8wA5oc0Kgf1CbJ4` | "Donate Now" (header), "Give Today"/"Give Now"/general donation, FloatingDonateButton, Footer "General Donation" |
| `mcdcDorm` | `https://donate.stripe.com/3cs8wA3g478E06IdRb` | MCDC Dormitory Fund |
| `mcdcFeeding` | `https://donate.stripe.com/5kA7sw3g4boU5r2cN6` | MCDC Feeding Program; Footer link |
| `maasaiBush` | `https://donate.stripe.com/fZe004aIw50w8DecNc` | Maasai Bush Ministry; Footer link |
| `maasaiGirls` | `https://donate.stripe.com/3cs4gkaIw2So5r27sT` | Girls' Rescue School |
| `serbia` | `https://donate.stripe.com/14k5ko17WcsY6v67sW` | Serbia Ministry |
| `pakistan` | `https://donate.stripe.com/28o7swaIweB6aLm5kP` | Pakistan Ministry |
| `floodRelief` | `https://donate.stripe.com/dR67sw8AoakQbPq9B6` | Emergency Flood Relief (banner, Home strip, MCDC strip, donation cards, Footer) |
| `sponsorElementary` | `https://buy.stripe.com/8wM6oscQE78EbPq5kI` | Elementary sponsorship ($25/mo) |
| `sponsorHighSchool` | `https://buy.stripe.com/4gw7swdUI78E9Hi00p` | High school sponsorship ($35/mo) |
| `sponsorFullDorm` | `https://buy.stripe.com/4gM3cv3hyfGy2RDauAgIo0y` | Full dorm sponsorship ($50/mo) |

---

## 4. Phone Numbers & Emails

| Contact | Value | Used where |
|---|---|---|
| Bob Hoke phone | `(623) 680-2950` → `tel:6236802950` | Footer (Contact col), Contact page |
| Ruby Hoke phone | `(623) 680-3191` → `tel:6236803191` | Footer, Contact page |
| Lori Loomis (Office Admin) phone | `(330) 957-1795` → `tel:3309571795` | Footer, Contact page |
| Contact form target email | `contact@adamloomis.online` | Contact form `mailto:` (see §11) — **this is the agency dev's address; client likely wants their own email** |
| Email field placeholder | `your@email.com` | Contact form placeholder only |

No social media links anywhere (no Facebook/Instagram/etc. in bundle). Only external links are the Stripe URLs.

---

## 5. Header / Nav (component `Header.tsx`)

Fixed header, dark `#1A1A1A` (90% + blur when at top of page, solid on scroll), height 90px. Logo (`Z.logo`) links to `/`.

**Primary nav (`nu`)** — uppercase, 13px, tracking-wider, gold on hover/active:
1. Home → `/`
2. About Us → `/about`
3. Kenya — MCDC → `/kenya-mcdc`
4. Kenya — Maasai → `/kenya-maasai`
5. Global Outreach → `/global-outreach`
6. Give → `/give`
7. Sponsor → `/sponsor-a-child`
8. Contact → `/contact`

**Secondary nav (`fp`)** — smaller (12px, lighter weight, `text-white/50`), rendered after the primary links:
9. Faith → `/faith`
10. Gospel → `/gospel`

**"Donate Now" button** (desktop, `btn-gold` small) → `we.general` (Stripe, new tab).

**Mobile:** hamburger toggles a slide-down menu listing all 10 links (primary then secondary). The em-dash in "Kenya — MCDC" / "Kenya — Maasai" is a literal `—`.

---

## 6. EmergencyBanner (component `EmergencyBanner.tsx`)

Dismissible red (`#C0392B`) bar, fixed top. Dismiss state lives in BannerContext (default visible).
- Bold "URGENT:" prefix.
- Desktop text: `Flooding has destroyed the boys' dormitory and campus wall at MCDC in Kenya. 40+ boys displaced.`
- Mobile text: `Flood damage at MCDC — 40+ boys displaced.`
- Link (underlined, bold): **`DONATE TO FLOOD RELIEF →`** → `we.floodRelief` (new tab).
- Dismiss "×" button (aria-label "Dismiss banner").

## FloatingDonateButton (component `FloatingDonateButton.tsx`)
Mobile-only (`lg:hidden`), appears after scrolling >300px. Gold pill, bottom-right. Heart icon + "Donate". → `we.general` (new tab).

---

## 7. Footer (component `Footer.tsx`)

Dark `#1A1A1A`. 4-column grid.

**Col 1 — Logo + tagline:** logo image, then:
> "Feeding the hungry, educating children, planting churches, and sharing the hope that Jesus is Lord in some of the hardest places on earth."

**Col 2 — "Quick Links":** Home `/`, About Us `/about`, Kenya — MCDC `/kenya-mcdc`, Kenya — Maasai `/kenya-maasai`, Global Outreach `/global-outreach`, **Give / Partner** `/give`, Sponsor a Child `/sponsor-a-child`, Contact `/contact`, Faith `/faith`. (Note: this list omits Gospel.)

**Col 3 — "Give":** General Donation → `we.general` (new tab); Sponsor a Child → `/sponsor-a-child`; Emergency Flood Relief → `we.floodRelief`; Maasai Bush Ministry → `we.maasaiBush`; MCDC Feeding Program → `we.mcdcFeeding`.

**Col 4 — "Contact":**
- `Bob & Ruby Hoke, Founders`
  `13311 W. Serenade Cir` / `Sun City West, AZ 85375`
  `(623) 680-2950` (Bob) · `(623) 680-3191` (Ruby)
- `Lori Loomis, Office Administrator`
  `573 Goodale Road` / `Jefferson, OH 44047`
  `(330) 957-1795`

**Bottom bar:** © line + "Back to Top" button (scrolls smooth to top).
Copyright: **`© 2026 Mercy in Action International. All Rights Reserved.`**

---

## 8. Shared section components

- **PageHero** (`PageHero.tsx`) — used by all interior pages. Props: `image, headline, subheadline, ctaText, ctaHref, ctaExternal (default false), overlay (default 0.55)`. Renders a full-bleed `<img>` (ken-burns), a dark overlay `rgba(26,26,26,overlay)`, gold-line, h1 headline, optional subheadline, optional CTA (`btn-gold`; external → new tab). min-h 50–60vh.
- **ImpactStats** (`ImpactStats.tsx`) — animated count-up stat row. Prop `stats:[{number, suffix?, label}]`, `bgDark` (default true → `#1A1A1A`). Layout adapts to 2/3/4 columns.
- **DonationCard** (`Gt`, `DonationCard.tsx`) — image + title + description + gold CTA (`btn-gold`, default label "Donate Now") → Stripe link in new tab. Props: `title, description, image, donateLink, buttonLabel`.
- **ImageGallery** (`jo`, `ImageGallery.tsx`) — masonry/grid lightbox gallery. Prop `images:[{src,alt}], columns` (3). Clicking opens a fullscreen lightbox with prev/next + counter.
- **AnimatedSection** (`K`) — scroll-reveal wrapper, variants: `fadeUp` (default), `fadeLeft`, `fadeRight`, `scaleIn`; optional `delay`.

---

## 9. PAGE: Home (`/`, `Home.tsx`)

1. **Hero** (full-screen, bg `<video>` autoplay/muted/loop, poster `Z.heroPoster`, src `Z.heroVideo`; dark gradient overlay).
   - H1: **Mercy in Action** / **International** ("International" in gold).
   - Subtitle: "Serving the lost and forgotten since 2001."
   - CTAs: **Give Today** (`btn-gold`) → `we.general` (new tab); **Our Story** (`btn-outline-white`) → `/about`.
   - Animated scroll-down chevron at bottom.

2. **Our Mission** (cream `#F7F5F2`, centered, max-w-3xl):
   - H2: "Our Mission"
   - Body: "Mercy in Action International is a 501(c)3 Christian humanitarian organization founded in 2001 by Bob and Ruby Hoke. We feed, educate, and house orphans in Nairobi's Mathare Valley slums, plant churches among the Maasai in Kenya's remote bush, and extend God's love to communities in Serbia and Pakistan. Every day, over 900 children receive meals, 80+ orphans have a safe home, and pastors are trained and equipped to reach their communities with the Gospel."

3. **ImpactStats** (dark): `900+` Children Fed Daily · `80+` Orphans Housed · `14` Grade Levels · `2%` Overhead Costs.

4. **Where We Serve** (white):
   - H2 "Where We Serve" + intro: "From the slums of Nairobi to the Maasai bush, from Serbia to Pakistan — every dollar, every prayer, every act of mercy reaches those who need it most."
   - 4 image cards (each links to a page, hover scale, gradient overlay, "Learn More →"):
     - **MCDC & Orphanage** (`Z.mcdc`, eyebrow "Kenya — Nairobi Slums") → `/kenya-mcdc` — "Feeding over 900 children daily and housing 80+ orphans in Mathare Valley — one of Africa's largest slums."
     - **Maasai Bush Ministry** (`Z.bomaMinistry`, eyebrow "Kenya — Maasai Bush") → `/kenya-maasai` — "Planting churches, supporting a girls' rescue school, and bringing the Gospel to remote Maasai communities."
     - **Serbia Outreach** (`Z.serbiaChurch`, eyebrow "Serbia") → `/global-outreach` — "Supporting church planting and pastoral training in post-communist Serbia."
     - **Pakistan Outreach** (`Z.pakistan`, eyebrow "Pakistan") → `/global-outreach` — "Supporting the Mehmood family's evangelistic ministry reaching communities with the Gospel."

5. **Scripture block** (dark): "Pure and undefiled religion before God and the Father is this: to visit orphans and widows in their trouble, and to keep oneself unspotted from the world." — **James 1:27 (NKJV)**

6. **Emergency strip** (red `#C0392B`):
   - H2 "Emergency: Flood Damage at MCDC"
   - "Recent flooding has destroyed the boys' dormitory and campus wall, displacing over 40 boys. We urgently need funds to rebuild and restore safety for these children. Every dollar goes directly to reconstruction."
   - White button "Donate to Flood Relief" → `we.floodRelief` (new tab).

7. **Partner With Us** (cream, centered):
   - H2 "Partner With Us"
   - "100% of our board members donate their time. Our overhead is just 2–3%. When you give to Mercy in Action, your donation goes directly to the people who need it most. Sponsor a child, fund a ministry, or give a one-time gift."
   - CTAs: **Ways to Give** (`btn-gold`) → `/give`; **Contact Us** (`btn-secondary`) → `/contact`.

---

## 10. PAGE: About (`/about`, `About.tsx`)

- **Hero:** `Z.heroAbout`. H1 "About Us". Sub: "The story of Mercy in Action International — from a calling to a movement."

1. **Our Story** (white, 7/5 split; photo `Z.bobRubyMamaJane`, caption "Bob and Ruby Hoke, Founders & CEO, with Mama Jane Nuthu"):
   - 5 paragraphs (verbatim):
     1. "Mercy in Action International exists to share the love of Jesus in both word and action -- reaching people in places where hope is scarce and the need is great."
     2. "Since 2001, we've had the privilege of serving children and families in some of the most vulnerable communities in East Africa and beyond. From feeding hungry children in Nairobi, to providing safe homes for orphans, to placing Bibles into the hands of pastors in remote villages, every effort is rooted in one mission: to see lives transformed by the Gospel."
     3. "What makes this work possible is a deep commitment to stewardship. Our board and team serve on a volunteer basis and cover their own travel expenses, allowing nearly every dollar given to go directly to the field -- where it matters most."
     4. "We believe that meeting practical needs opens the door for lasting change. Through food, education, medical care, church planting, and the distribution of God's Word, we are seeing lives restored, communities strengthened, and hope take root."
     5. "Mercy in Action International is an IRS-approved 501(c)(3) nonprofit organization, headquartered in Jefferson, Ohio."
   (The `--` are literal double-hyphens in the source.)

2. **What We Believe** (cream) — 3 numbered cards:
   - **1 · Faith-Driven** — "Everything we do flows from our faith in Jesus Christ. We believe the Gospel is the ultimate answer to poverty, injustice, and hopelessness."
   - **2 · Radical Stewardship** — "With only 2–3% overhead, we ensure that virtually every dollar reaches the field. 100% of our board members volunteer their time."
   - **3 · Local Leadership** — "We invest in local leaders like Mama Jane Nuthu, Pastors Sasha and Sara Vijakic, and the Mehmood family -- empowering communities to sustain their own transformation."

3. **Our Board** (white, photo `Z.board` + text):
   - "Mercy in Action International is governed by a dedicated board of directors who donate 100% of their time. Every board member is a committed Christian who shares the vision of serving the lost and forgotten."
   - "The board provides strategic oversight, financial accountability, and spiritual guidance to ensure that MIA remains faithful to its mission and responsible with every dollar entrusted to us."

4. **Join the Mission** (dark CTA): "Whether through prayer, giving, or partnership — you can be part of the story God is writing through Mercy in Action." CTAs: **Give Today** (`btn-gold`) → `we.general`; **Get in Touch** (`btn-outline-white`) → `/contact`.

---

## 11. PAGE: Contact (`/contact`, `Contact.tsx`)

- **Hero:** `Z.children6`. H1 "Contact Us". Sub: "We'd love to hear from you. Reach out with questions, prayer requests, or partnership inquiries."

**Layout:** 5/7 split. Left = contact info, right = form.

**Left column "Get in Touch"** — three icon blocks + tax box:
- **Bob and Ruby Hoke, Founders** — 13311 W. Serenade Cir, Sun City West, AZ 85375 — `(623) 680-2950` (Bob), `(623) 680-3191` (Ruby).
- **Lori Loomis, Office Administrator** — 573 Goodale Road, Jefferson, OH 44047 — `(330) 957-1795`.
- **Email** — "For general inquiries, partnership discussions, or prayer requests, please use the contact form or reach out via mail."
- **Tax Information** box (cream): "Mercy in Action International is a registered 501(c)3 nonprofit organization. All donations are tax-deductible to the fullest extent of the law. EIN available upon request."

**Right column — form panel (cream):**
- H3 "Let's Get Started" + "Let's get started with:" then bullet list:
  - "Your child sponsorship"
  - "Your ministry donation"
  - "Your interest in hosting the Hokes for a speaking engagement"
- "Complete the form below to receive more information."

**FORM FIELDS (in DOM order):**
| # | Label | name | type | required | placeholder |
|---|---|---|---|---|---|
| 1 | Name * | `name` | text | yes | "Your name" |
| 2 | Email * | `email` | email | yes | "your@email.com" |
| 3 | Subject | `subject` | text | no | "How can we help?" |
| 4 | Message * | `message` | textarea (rows 6) | yes | "Your message..." |
| 5 | Phone | `phone` | tel | no | "(555) 555-5555" |

(Fields 1 & 2 share a 2-col grid row; Subject, Message, Phone are full width below.)
Submit button: **"Send Message"** (`btn-gold`).

**SUBMIT BEHAVIOR (verbatim logic):** On submit, `preventDefault()`, reads `name, email, phone, subject, message`, builds the body, and navigates:
```js
const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0A${message}`;
window.location.href = `mailto:contact@adamloomis.online?subject=${encodeURIComponent(subject)}&body=${body}`;
```
- Opens the user's mail client. **No server, no validation beyond HTML `required`, no success/error UI.** The `subject` field becomes the email subject; the body is `Name: … / Email: … / Phone: … / <blank line> / <message>`. (The body URL-encodes CRLFs as `%0D%0A` but does NOT `encodeURIComponent` the user-typed values — leave as-is or improve on rebuild.)
- **Target address = `contact@adamloomis.online`** (the agency dev's catch-all). For the rebuild, swap to the client's real inbox and/or convert to Netlify Forms.

**Bottom — "Where We Work"** (cream): "Our founders are based in Sun City West, Arizona, with our administrative office in Jefferson, Ohio. Our work spans four countries: Kenya, Serbia, Pakistan, and the United States." Then a 4-tile grid: **Kenya** "MCDC & Maasai Bush" · **Serbia** "Church Planting" · **Pakistan** "Evangelistic Ministry" · **USA** "Headquarters".

---

## 12. PAGE: Faith (`/faith`, `Faith.tsx`)

- **Hero:** `Z.heroFaith`, overlay 0.6. H1 "Our Faith". Sub: "The Gospel of Jesus Christ is the foundation of everything we do."

1. **Statement of Faith** (white, max-w-3xl) — 5 paragraphs:
   1. "Mercy in Action International is a Christian organization. Our faith in Jesus Christ is not merely a label — it is the driving force behind every meal served, every child educated, every church planted, and every life touched by our ministry."
   2. "We believe that the Bible is the inspired, infallible Word of God and the ultimate authority for faith and practice. We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit."
   3. "We believe that Jesus Christ is the Son of God, born of a virgin, who lived a sinless life, died on the cross for the sins of humanity, rose bodily from the dead, and ascended to heaven where He sits at the right hand of the Father."
   4. "We believe that salvation is by grace alone, through faith alone, in Christ alone. No amount of good works can earn salvation — it is a free gift from God to all who believe."
   5. "We believe that the church is the body of Christ on earth, called to worship God, make disciples, and serve the poor and marginalized. We believe in the Great Commission — the command of Jesus to go into all the world and preach the Gospel to every creature."

2. **Scripture block** (dark): "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life." — **John 3:16 (NKJV)**

3. **Why Faith Drives Our Work** (cream) — 3 paragraphs:
   1. "We do not serve the poor simply because it is a good thing to do. We serve because Jesus commanded us to. We feed the hungry because He fed the hungry. We care for orphans because He calls us to defend the fatherless. We preach the Gospel because He told us to go into all the world."
   2. "Our humanitarian work and our evangelistic work are inseparable. We believe that meeting physical needs opens doors for the Gospel, and that the Gospel transforms lives in ways that no amount of material aid ever could."
   3. "Every child at MCDC hears the Gospel. Every Maasai boma we visit hears the Gospel. Every community we serve in Serbia and Pakistan hears the Gospel. This is not an afterthought — it is the heart of who we are."

4. **Scriptures That Guide Us** (white) — 2-col grid of 4 verse cards:
   - "Pure and undefiled religion before God and the Father is this: to visit orphans and widows in their trouble, and to keep oneself unspotted from the world." — James 1:27 (NKJV)
   - "How beautiful on the mountains are the feet of those who bring good news, who proclaim peace, who bring good tidings, who proclaim salvation." — Isaiah 52:7 (NIV)
   - "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit." — Matthew 28:19 (NKJV)
   - "For I was hungry and you gave me something to eat, I was thirsty and you gave me something to drink, I was a stranger and you invited me in." — Matthew 25:35 (NIV)

5. **Join Us in This Mission** (dark CTA): "Whether through prayer, giving, or partnership — you can be part of what God is doing through Mercy in Action International." CTAs: **Are You Right With God?** (`btn-gold`) → `/gospel`; **Give Today** (`btn-outline-white`) → `we.general`.

---

## 13. PAGE: Gospel (`/gospel`, `Gospel.tsx`)

- **Hero:** `Z.heroFaith`, overlay 0.65. H1 "Are You Right With God?". Sub: "The most important question you will ever answer."

1. **Intro** (white) — 2 paragraphs:
   1. "Most people we talk to say they believe in God, heaven and hell. And many are trying to find out how they can be assured of somehow going to heaven when they die. They know they need to do something, but what?"
   2. "Some put their faith in a pastor or a church or a denomination. Some think works is the answer and that somehow God weighs the good against the bad and then decides where you will spend eternity."

2. **The Bible Answer** (dark, centered, Playfair) — 5 lines:
   - "A church can't save you."
   - "A priest or pastor can't save you."
   - "A denomination or religion can't save you."
   - "Good works won't save you."
   - (gold, bold) "And you can't save yourself."

3. **God's provision** (white):
   - "God provided for our salvation by giving His very own Son, Jesus, as the only perfect sacrifice for our sins. Jesus shed His blood, gave His life, and took our sins upon Himself as He hung on the cross at Calvary. The old song says it all:"
   - Pull-quote (cream): "He paid a debt He did not owe. I owed a debt I could not pay."
   - "But it didn't stop at the cross. To prove that He was, in fact, the Son of God, God raised Him from the dead! We don't serve a dead God. Our Lord and Savior, Jesus Christ is alive and offers the free gift of eternal life to everyone who believes in Him and what He has done."
   - "God loves His creation (mankind) and He loves you and wants the best for you, here and now, and in eternity. And don't ever think you've done something so bad that God could never forgive you."

4. **Here Is What the Bible Says** (cream) — 4 verse cards:
   - "For we all have sinned and fall short of the glory of God." — Romans 3:23
   - "The wages of sin is death (eternal life in hell), but the gift of God is eternal life in Christ Jesus our Lord." — Romans 6:23
   - "For God so loved the world (you) that He gave His only begotten Son that whosoever believes in Him should not perish but have everlasting life." — John 3:16
   - "Whoever (you) calls upon the name of the Lord shall be saved." — Romans 10:13

5. **Call** (dark, centered):
   - `Hell was prepared for the devil and his demons, not for you. Say "no" to the devil and "yes" to Jesus.`
   - (gold) "The choice is yours. Do it now!"

6. **A Prayer of Salvation** (white):
   - "If you want assurance that you will go to heaven when you die, pray this prayer:"
   - Prayer box (cream, italic): "God, I come into Your presence. I confess I am a sinner in need of a Savior. Free me and cleanse me from all of my sins by the blood of Your Son, Jesus. Fill me with Your Holy Spirit that I may be equipped to serve You and You alone to the best of my ability. Jesus, I now confess You are my Lord and Savior, and believe in my heart that God raised You from the dead. And since You are alive, I know You have heard my prayer. Thank You, God, that my spirit is now saved, born again and right with You, and that heaven is my future home. In Jesus' name, Amen."
   - "If you prayed that prayer, we would love to hear from you."
   - CTAs: **Contact Us** (`btn-gold`) → `/contact`; **Our Statement of Faith** (outline dark) → `/faith`.

---

## 14. PAGE: KenyaMCDC (`/kenya-mcdc`, `KenyaMCDC.tsx`)

- **Hero:** `Z.mcdc`. H1 "Kenya — MCDC". Sub: "Mathare Child Development Centre & Orphanage — feeding, educating, and housing children in one of Africa's largest slums." CTA **Support MCDC** → `we.mcdcFeeding` (external).

1. **Mathare Child Development Centre** (white, 7/5; photo `Z.mcdcBuilding`, caption "The MCDC campus in Mathare Valley, Nairobi") — 3 paragraphs:
   1. "Mathare Valley is one of the oldest and largest slums in Nairobi, Kenya, home to over 500,000 people living in extreme poverty. In this environment, children face hunger, lack of education, disease, and exploitation daily."
   2. "The Mathare Child Development Centre (MCDC) was established with the help of Mercy in Action to provide a safe haven for these children. What began as a small feeding program has grown into a comprehensive campus that includes a school, orphanage, dormitories, a feeding program, and vocational training."
   3. "Under the tireless leadership of Mama Jane Nuthu, MCDC feeds over 900 children daily, provides education from preschool through grade 12, and houses orphans who have nowhere else to go. Many MCDC graduates have gone on to high school and university through MIA's scholarship program."

2. **ImpactStats** (dark): `900+` Children Fed Daily · `80+` Orphans Housed · `14` Grade Levels · `24+` Years Serving.

3. **What MCDC Provides** (dark, patterned bg) — intro "A comprehensive approach to breaking the cycle of poverty through care, education, and opportunity." Then 3 image cards:
   - **Daily Feeding Program** (`Z.children3`) — "Over 900 children receive nutritious meals every day. For many, this is their only reliable meal."
   - **Education (Preschool–12th Grade)** (`Z.children4`) — "14 grade levels from Preschool 1 & 2 through 12th grade, with dedicated teachers giving children a path out of poverty."
   - **Orphanage & Dormitories** (`Z.dormitory1`) — "Children who have lost parents find shelter, care, and a loving family environment at MCDC."
   Then 3 icon (no-image) cards:
   - **University Scholarships** — "MIA sponsors promising MCDC graduates through high school and university, breaking the cycle of poverty."
   - **Vocational Training** — "Older students receive practical skills training to prepare them for employment and self-sufficiency."
   - **Medical Care** — "Basic medical care and health education for children and families, addressing immediate and preventive needs."

4. **Emergency strip** (red): H2 "Emergency: Flood Damage" — "Recent flooding has destroyed the boys' dormitory and the campus perimeter wall, displacing over 40 boys. We urgently need funds to rebuild and restore safety for these children. The estimated cost for repairs is significant, and every dollar goes directly to reconstruction." Button "Donate to Flood Relief" → `we.floodRelief`.

5. **Life at MCDC** (white) — ImageGallery (3 cols). Images: `children1, children2` ... (gallery array also includes campus/students), specifically: campus shots + `Z.campus1, campus2, mcdcStudents1, mcdcStudents2` plus children images. (Gallery `i` array, alt texts: "Children at MCDC", "Students learning", "Children at play", "Classroom activities", "...quarters", "MCDC campus", "Campus grounds", "MCDC students", "Students at MCDC".)

6. **Breaking the Cycle Through Education** (cream, 5/7; photo `Z.universityScholarship`):
   - "MIA's scholarship program has sent dozens of MCDC graduates to vocational schools and university. These young men and women are the first in their families to receive higher education — and they are transforming their communities as a result."
   - "Sponsoring a child's education is one of the most powerful ways to break the cycle of poverty. For as little as $25/month, you can provide a child with school fees, uniforms, books, and meals."
   - CTAs: **Sponsor Elementary ($25/mo)** (`btn-gold`) → `we.sponsorElementary`; **Sponsor High School ($35/mo)** (`btn-secondary`) → `we.sponsorHighSchool`.

7. **Support MCDC** (white) — 3 DonationCards:
   - **MCDC Feeding Program** (`Z.children3`) "Feed over 900 children daily. For many, this is their only meal. Your gift provides nutrition and hope." → `we.mcdcFeeding`.
   - **MCDC Dormitory Fund** (`Z.dormitory1`) "Help rebuild and maintain the dormitories that house orphans who have no other home." → `we.mcdcDorm`.
   - **Flood Relief** (`Z.slums3`) "Emergency funds to rebuild the boys' dormitory and campus wall destroyed by recent flooding." button "Give Now — Urgent" → `we.floodRelief`.

---

## 15. PAGE: KenyaMaasai (`/kenya-maasai`, `KenyaMaasai.tsx`)

- **Hero:** `Z.heroKenyaBush`. H1 "Kenya — Maasai Bush". Sub: "Planting churches, rescuing girls, and bringing the Gospel to remote Maasai communities." CTA **Support Bush Ministry** → `we.maasaiBush` (external).

1. **Maasai Bush Ministry** (white, 7/5; photo `Z.bobAndChurch`, caption "Bob with a Maasai bush church congregation") — 3 paragraphs:
   1. "Deep in the Kenyan bush, far from paved roads and modern infrastructure, the Maasai people live as they have for centuries — in bomas (traditional homesteads) scattered across vast, arid landscapes. Most have never heard the Gospel."
   2. "Mercy in Action's bush ministry partners with Firewind Ministries, and travels into these remote areas to plant churches, share the Gospel, and build relationships with Maasai communities."
   3. "What began as a single church plant has grown into a network of bush congregations, each led by a trained Maasai pastor. MIA helps provide funding for pastoral training and Bibles in the Maasai (May) language."

2. **ImpactStats** (dark, 3 stats): `50,000+` Bibles Distributed · `50+` Girls Rescued · `25+` Years in the Bush. (Note: `5e4` = 50000.)

3. **Girls' Rescue School** (cream, 5/7; photo `Z.girlsSchool`) — 3 paragraphs:
   1. "In Maasai culture, girls face the threat of early forced marriage and female genital mutilation (FGM). Many are pulled from school as young as 10 or 11 to be married off for a bride price of cattle."
   2. "MIA supports a girls' rescue school — built on the generous and compassionate legacy of Ruth Hoke — that provides a place of safety for girls fleeing these realities. Today, 50 girls in grades 4-8 are living here — protected, cared for, and given the chance to simply be children again. At the school, they receive education, housing, daily meals, and Christian discipleship, opening the door to a future that once felt impossible."
   3. "What was once fear and uncertainty is being replaced with dignity, confidence, and hope. These girls are not only finding freedom — they are growing into young women who will one day help change the story for others in their communities."
   - CTA: **Support the Girls' School** (`btn-gold`) → `we.maasaiGirls`.

4. **Boma-to-Boma Evangelism** (white, photo `Z.bomaMinistry` on right) — 3 paragraphs:
   1. "The heart of the bush ministry is boma-to-boma evangelism. Team members and the Maasai pastors travel deep into the bush — sometimes on foot or by motorcycle over rough terrain — to visit Maasai homesteads."
   2. "They share meals, pray with families, and share the Gospel in the Maa language. Over time, these relationships bear fruit as individuals and families come to faith in Christ. New believers are discipled and gathered into bush churches."
   3. "This patient, relational approach is the only way to reach the Maasai — a proud, traditional people who are deeply suspicious of outsiders. Trust must be earned, and the Gospel must be lived before it is spoken."

5. **Scripture block** (dark): "How beautiful on the mountains are the feet of those who bring good news, who proclaim peace, who bring good tidings, who proclaim salvation." — **Isaiah 52:7 (NIV)**

6. **Ministry in the Bush** (cream) — ImageGallery (3 cols). Images: `bomaMinistry` ("Boma ministry in the bush"), `bushLandscape` ("...landscape"), `bushMinistry` ("Ministry in the bush"), `girlsSchool` ("Girls rescue school"), `girlsSchoolFood` ("Girls school food preparation").

7. **Support the Maasai Ministry** (white) — 2 DonationCards:
   - **Bush Church Planting** (`Z.maasai1`) "Support the building and growth of churches in remote Maasai communities through pastoral training, Bibles, and ministry supplies." → `we.maasaiBush`.
   - **Girls' Rescue School** (`Z.girlsSchool`) "Help rescue girls from early marriage and FGM. Your gift provides education, housing, food, and a future." → `we.maasaiGirls`.

---

## 16. PAGE: GlobalOutreach (`/global-outreach`, `GlobalOutreach.tsx`)

- **Hero:** `Z.serbiaChurch`. H1 "Global Outreach". Sub: "Extending God's love beyond Kenya — to Serbia and Pakistan."

1. **Serbia** (white, 7/5; photo `Z.serbiaCrowd`, caption "A growing congregation in Serbia"):
   - "Mercy in Action partners with local Serbian pastors, Sasha and Sara Vijakic, to support church planting, pastoral training, and community outreach. MIA provides financial support to these courageous leaders who are building the church in difficult soil."
   - CTA **Support Serbia Ministry** (`btn-gold`) → `we.serbia`.

2. **Serbia Ministry Photos** (cream) — ImageGallery (3 cols), array `i`: `serbiaChurch` ("Church in Serbia"), `serbiaCrowd` ("...crowd"), plus other Serbia images (serbiaPastors, serbia1, serbia2, serbia).

3. **Pakistan** (white, 5/7; photo `Z.mehmoods`, caption "The Mehmood family — MIA's partners in Pakistan") — 4 paragraphs:
   1. "Pakistan is one of the most challenging mission fields in the world. Christians make up less than 2% of the population and often face intense persecution. Sharing the Gospel openly can be dangerous—even life-threatening."
   2. "Mercy in Action partners with Asher and Anita Mehmood, who are based in the United States, and work closely with a dedicated team of pastors and church leaders serving communities throughout Pakistan. Together, they are advancing the Gospel in powerful and practical ways."
   3. "In areas where families are trapped in generational slavery within brick factories, micro schools have been established to give children access to education, dignity, and hope for a different future. At the same time, the message of Christ is spreading, with over 150 house churches being planted as new believers gather, grow, and share their faith."
   4. "MIA helps support these ministries by providing food for struggling families, textbooks for students, and Bibles for new believers. Through these combined efforts, lives are being transformed—both physically and spiritually—as the light of the Gospel continues to shine in some of the darkest places."
   - CTA **Support Pakistan Ministry** (`btn-gold`) → `we.pakistan`.

4. **Pakistan Ministry Photos** (cream) — ImageGallery (3 cols), array `c`: `pakistan` ("...outreach"), `pakistanOutreach1` ("Pakistan community"), `pakistanOutreach2` ("Pakistan ministry work"), `pakistanFamily` ("Pakistan family ministry").

5. **Scripture block** (dark): "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit." — **Matthew 28:19 (NKJV)**

6. **Support Global Outreach** (white) — 2 DonationCards:
   - **Serbia Ministry** (`Z.serbiaChurch`) "Support church planting and pastoral training in post-communist Serbia. Help build the evangelical church in difficult soil." → `we.serbia`.
   - **Pakistan Ministry** (`Z.pakistan`) "Support the Mehmood family's courageous evangelistic ministry in one of the world's most challenging mission fields." → `we.pakistan`.

---

## 17. PAGE: Give (`/give`, `Give.tsx`)

- **Hero:** `Z.heroGive`. H1 "Give". Sub: "100% of board members donate their time. Overhead is just 2–3%. Your gift goes directly to those who need it most." CTA **Give Now** → `we.general` (external).

1. **Why Give to MIA?** (white) — intro: "Your generosity does more than meet needs—it changes lives for eternity. Through Mercy in Action, people of all ages are fed, educated, and introduced to the love of Christ in places where hope is often hard to find." Then 3 icon features:
   - **Direct Impact** — "With only 2–3% overhead, virtually every dollar you give reaches the children and communities we serve."
   - **Volunteer Board** — "100% of our board members donate their time. No one profits from your generosity — it all goes to the mission."
   - **Tax Deductible** — "MIA is a registered 501(c)3 nonprofit. All donations are tax-deductible to the fullest extent of the law."

2. **General Donation** (dark, centered): "A general donation allows MIA to direct funds where they are needed most — whether that's feeding children, rebuilding after a flood, supporting a pastor, or covering operational costs." CTA **Give a General Donation** (`btn-gold`) → `we.general`.

3. **Sponsor a Child** (cream): "Monthly sponsorship provides a child with education, meals, uniforms, books, and a safe environment. You can change a life for as little as $25 per month." CTA **View Children Waiting for Sponsors** (`btn-gold`) → `/sponsor-a-child`. Then 3 pricing cards:
   - **Elementary Sponsorship — $25/month** (`Z.children2`) "Covers school fees, meals, uniforms, and supplies for one elementary-age child at MCDC." → `we.sponsorElementary` ("Sponsor Now").
   - **High School Sponsorship — $35/month** (`Z.universityScholarship`) "Covers boarding school fees, meals, uniforms, and supplies for one MCDC graduate attending high school." → `we.sponsorHighSchool`.
   - **Full Dorm Sponsorship — $50/month** (`Z.dormitory1`) "Covers full dormitory housing, meals, education, and care for one orphan living at the MCDC campus." → `we.sponsorFullDorm`.

4. **Give to a Specific Ministry** (white) — 7 DonationCards (3-col grid):
   - **MCDC Feeding Program** (`Z.children3`) "Feed over 900 children daily in Mathare Valley. For many, this is their only reliable meal." → `we.mcdcFeeding`.
   - **MCDC Dormitory Fund** (`Z.dormitory2`) "Support the dormitories that house orphans who have no other home." → `we.mcdcDorm`.
   - **Flood Relief — Urgent** (`Z.slums3`) "Emergency funds to rebuild the boys' dormitory and campus wall destroyed by recent flooding." button "Give Now — Urgent" → `we.floodRelief`.
   - **Maasai Bush Ministry** (`Z.bomaMinistry`) "Your generous donation helps to build remote bush churches, Bibles, bicycles, motorcycles and other items that Maasai pastors and congregations might urgently need." → `we.maasaiBush`.
   - **Girls' Rescue School** (`Z.girlsSchool`) "Help rescue Maasai girls from early marriage and FGM. Provide education and a future." → `we.maasaiGirls`.
   - **Serbia Ministry** (`Z.serbiaChurch`) "Support church planting and pastoral training in post-communist Serbia." → `we.serbia`.
   - **Pakistan Ministry** (`Z.pakistan`) "Support the evangelistic and humanitarian ministry in Pakistan." → `we.pakistan`.

5. **Other Ways to Give** (cream, max-w-3xl) — labeled blocks:
   - **Give by Check** — `Make checks payable to "Mercy in Action International" and mail to:` → address box: `Mercy in Action International / 573 Goodale Rd. / Jefferson, OH 44047`.
   - **Donate Stock** — "Give stock that has grown in value and make taxes evaporate. You can secure a charitable deduction for the current value, eliminate capital gains tax, and help more children. Some use this option to diversify their stock portfolio and adjust their cost basis."
   - **Donate a Life Insurance Policy** — `Consider donating an "unneeded" life insurance policy to help make fullness of life possible for communities in need. Perhaps you own a policy originally purchased to protect your child who is now a financially independent adult. Simply make Mercy In Action, International both owner and beneficiary of your paid-up policy to receive a charitable deduction and make a significant gift.`
   - **Donate With Your Bank's Bill Paying Service** — "Automatic debits can be sent from your checking account. Set up a recurring or one-time payment through your bank's online bill pay directed to Mercy in Action International."
   - **Pray for Us** — "Prayer is the foundation of everything we do. Please pray for the children at MCDC, the Maasai bush churches, our partners in Serbia and Pakistan, and the Hoke family."
   - **Contact Us** — "Have questions about giving or want to discuss a partnership? [Get in touch](/contact)." (inline link to `/contact`).

---

## 18. PAGE: SponsorChild (`/sponsor-a-child`, `SponsorChild.tsx`)

- **Hero:** `Z.heroGive`. H1 "Sponsor a Child". Sub: "Change a child's life with a monthly gift. Your sponsorship provides food, education, and hope." CTA **Learn How It Works** → `#how-it-works` (in-page anchor, not external).

1. **How Sponsorship Works** (white, `id="how-it-works"`): "When you sponsor a child at MCDC, your monthly gift goes directly to providing that child with daily meals, quality education, school supplies, and a safe environment. 100% of your sponsorship reaches the field." Then 3 steps:
   - **Choose a Child** — "Browse the children below and select one who speaks to your heart."
   - **Give Monthly** — "Elementary students are $25/month. Junior high and high school students are $35/month."
   - **Change a Life** — "Your gift provides daily meals, education, and the love of Christ to a child in need."

2. **Elementary Students** (cream) — "Preschool through Grade 6", header price **$25/month**. Count line: "{N} children waiting for a sponsor". 4-col grid of child cards (array `mp`).

3. **Junior High & High School** (white) — "Grade 7 through Grade 12", header price **$35/month**. Count line: "{N} students waiting for a sponsor". 4-col grid (array `hp`).

4. **Full Dorm Sponsorship** (dark, centered): H2 "Full Dorm Sponsorship" — "For $50/month, you can provide a child with full room and board in the MCDC dormitories — a safe home, daily meals, and education all in one." + "This is ideal for orphans and children who have no safe home to return to." CTA **Sponsor a Dorm Child — $50/mo** (`btn-gold`) → `we.sponsorFullDorm`.

5. **Other Ways to Help** (cream, centered): "Not ready to sponsor a specific child? You can still make a difference with a one-time gift or by supporting one of our other ministries." CTAs: **View All Giving Options** (`btn-gold`) → `/give`; **Contact Us** (`btn-secondary`) → `/contact`.

### Child card component (`pp`) behavior
Each card: photo (`child.photo`), name overlay, `{id} · {grade}` line, bio paragraph, price ($25 if `tier==="elementary"` else $35) + "/month", and a **Sponsor** button (heart icon) → Stripe link (`we.sponsorElementary` for elementary, `we.sponsorHighSchool` for secondary), opens new tab. **Sponsor buttons go straight to Stripe — they do NOT open the contact form.** If `child.sponsored` is true: a gold "Sponsored" badge shows, the card dims, and instead of a button it shows the italic text "Thank you!". (All 8 children currently have `sponsored: false`.)

### The 8 children

**Elementary (`mp`, $25/mo):**

| Name | ID | Grade | Photo | Bio |
|---|---|---|---|---|
| Abigael | #1788 | Preschool | `childAbigael` | "Abigael is just beginning her journey, but even at her young age, she faces hunger and hardship that no child should have to endure. Will you help give her a strong start?" |
| Fine | #1809 | Grade 4 | `childFine` | "Fine comes from a difficult home situation, and without help, staying in school and receiving regular meals is not guaranteed. Could you help provide the stability he needs?" |
| Keirot | #1787 | Preschool | `childKeirot` | "Keirot is small and vulnerable, living in conditions where food and safety are uncertain, but a sponsor could change everything. Will you be the one to care for her?" |
| Kylan | #1785 | Preschool | `childKylan` | "Kylan deserves a chance to learn and grow, but life in the slums makes even the simplest opportunities out of reach. Would you help open that door for him?" |

**Junior High & High School (`hp`, $35/mo):**

| Name | ID | Grade | Photo | Bio |
|---|---|---|---|---|
| Jackline | #1427 | Grade 7 | `childJackline` | "Jackline is working hard to stay in school, but without support, the pressures of life in the slums could force her to drop out before finishing. Would you help her keep going?" |
| Blessing | #1690 | Grade 7 | `childBlessing` | "Blessing dreams of continuing her education, but daily struggles with hunger and poverty make it hard to keep that dream alive. Could you be the one who stands with her?" |
| Daniel | #1686 | Grade 7 | `childDaniel` | "Daniel is determined to learn, but growing up in the slums means every day is a fight just to stay in school. Will you help give him that chance?" |
| Jayden | #1685 | Grade 7 | `childJayden` | "Jayden wants an education and a future, but without a sponsor, the challenges around him could easily pull him away from both. Would you step in for him?" |

(Note: no explicit "age" field — only grade. "Ages" mentioned in the original ask map to grades above. All locations are MCDC / Mathare Valley, Nairobi, Kenya. Monthly amount is by tier, not per-child.)

---

## 19. PAGE: NotFound (`/404` + fallback, `NotFound.tsx`)

Generic shadcn-style 404 (NOT brand-themed — uses Tailwind slate/blue/red defaults, no Header/Footer styling match). Centered card on slate gradient:
- Red alert-circle icon (pulsing).
- "404" / "Page Not Found"
- "Sorry, the page you are looking for doesn't exist." / "It may have been moved or deleted."
- Button "Go Home" (blue) → navigates to `/`.

(On rebuild, consider re-theming this to match the brand.)

---

## 20. Rebuild Notes / Flags

- **Contact form email** targets `contact@adamloomis.online` (agency dev address) — replace with the client's inbox or migrate to Netlify Forms per build standards.
- **Stripe links are live payment links** — confirm they belong to the client's Stripe account before cutover (they currently work in new tabs). The amounts/recurring config live on Stripe, not in code.
- **Space-named images** (Bob/Ruby/Mama Jane, Boma Ministry, Girls school, Serbia *, university scholarship) use `%20` URL-encoding and are NOT yet in `client/public/media/` — download/rename them.
- **`Untitleddesign-...png`** in media is unreferenced (favicon/og candidate — verify in index.html).
- No social media links exist; if the client has socials, they'd be net-new.
- Fonts (Playfair Display + Inter) load via `<link>` in index.html (not CSS @import) — preserve those tags.
- Footer "Quick Links" omits Gospel; header secondary nav includes both Faith + Gospel. Keep this asymmetry or normalize on rebuild.
- "Copyright 2026" — current; keep dynamic year if desired.
- EmergencyBanner + flood-relief CTAs are time-sensitive content; confirm whether the flood emergency is still active before relaunch.
