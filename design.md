# Roofing Company — Brand & Design System

*A reference document for building the website and social media assets.*
*Version 1.0 — prepared July 2026*

> Replace **"[Company Name]"** throughout with your real business name once decided. Everything else — colors, type, layout, copy direction — is ready to build from.

---

## 1. Research Summary

Before designing, twelve competitor/reference sites (mostly regional "USA Roofing"-style contractors) were reviewed for patterns in structure, content, and positioning. Common threads that show up almost everywhere in this industry:

- **Hero promise**: a one-line value statement + a phone number + a "Free Inspection / Free Estimate" button, above the fold.
- **Trust signals stacked early**: BBB rating, years in business, "family-owned," manufacturer badges (GAF, Owens Corning, CertainTeed, Malarkey, IKO), licensed/insured/bonded.
- **Service grid**: Residential, Commercial, Repair, Replacement, Maintenance/Inspection, Storm & Hail/Insurance Restoration, Gutters, New Construction, Sheet Metal.
- **Service-area proof**: a map or list of counties/cities served.
- **Social proof**: Google review widget, star ratings, real names, short quotes.
- **Insurance-claim help** is a recurring differentiator — many customers arrive after storm damage and want a company that can "deal with the adjuster."
- **Heavy reliance on stock WordPress/Elementor templates** — busy, ad-hoc color use (usually red/navy/black), inconsistent type, and a slightly generic "contractor site" feel.

**Design implication:** your site should keep the *content logic* that works (trust signals early, clear services, service area, reviews, easy contact) but should look nothing like a template. The direction below uses a warm, formal, editorial palette instead of the red/white/blue "contractor" cliché, and borrows its visual signature from something specific to roofing itself: the architectural pitch/measurement mark.

---

## 2. Brand Foundation

### 2.1 Positioning statement
[Company Name] is a licensed, insured roofing contractor serving [region/metro area], offering residential and commercial roof repair, replacement, maintenance, and storm restoration — built on transparent estimates, manufacturer-certified materials, and workmanship that holds up to inspection, not just to a sales pitch.

### 2.2 Mission
> To protect what matters most — homes, businesses, and the people inside them — through roofing craftsmanship built on honesty, precision, and materials made to last.

### 2.3 Vision
> To be the most trusted roofing partner in every community we serve — known as much for how we treat people as for the roofs we build.

### 2.4 Core Values

| Value | What it means in practice |
|---|---|
| **Craftsmanship** | Every roof is installed to manufacturer spec, not just "good enough." |
| **Integrity** | Honest inspections, written estimates, no scare tactics or pressure. |
| **Reliability** | We show up when we say we will, and we finish what we start. |
| **Safety** | Certified crews, proper fall protection, job-site cleanup every day. |
| **Community** | Local crews, local accountability, local reviews we stand behind. |

### 2.5 Brand voice
- **Formal but human** — confident and plainspoken, never salesy or full of exclamation points.
- **Specific over clever** — "25-year manufacturer warranty on GAF Timberline shingles," not "the best roof ever."
- **Calm authority** — especially in storm/damage content, tone should reassure, not alarm.
- **Active voice** — "We inspect your roof," not "Your roof will be inspected."

### 2.6 Tagline options
- "Built to Weather Everything."
- "Roofing, Done Right the First Time."
- "Precision Roofing. Honest Estimates."

---

## 3. Visual Identity

### 3.1 Why this direction
The brief calls for a *professional*, non-generic, white/cream-background site with formal, soft typography. Rather than the industry-standard red/navy palette or the generic "AI cream + terracotta" combination, this system uses a **slate + weathered copper** palette — materials pulled directly from a roof itself (slate shingles, oxidized copper flashing, cut stone) — set on a warm paper-white ground. The recurring graphic signature is a **pitch-line mark**: a thin diagonal rule with a small tick and an angle label (e.g. `6:12`), echoing the roof-pitch notation used on architectural drawings. It appears as a section divider, a corner registration mark on photos, and a loading/hover detail — one motif, used with restraint.

### 3.2 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` Paper White | `#FAF7F1` | Primary page background |
| `--color-bg-alt` Warm Cream | `#F1ECE1` | Alternating section bands, card backgrounds |
| `--color-ink` Charcoal Slate | `#232B31` | Headings, nav, footer, primary text |
| `--color-slate` Slate Gray | `#5B6670` | Body copy, secondary text |
| `--color-copper` Weathered Copper | `#A65A34` | Primary accent — CTA buttons, links, active states |
| `--color-copper-dark` Deep Copper | `#824529` | CTA hover/pressed state |
| `--color-pine` Deep Pine | `#3F5C4E` | Secondary accent — badges, "licensed & insured" tags, success states |
| `--color-brass` Brass Gold | `#B8925B` | Tertiary accent — star ratings, awards, premium callouts (use sparingly) |
| `--color-line` Hairline | `#DDD6C9` | Borders, dividers, table rules |
| `--color-white` True White | `#FFFFFF` | Cards on cream background, form fields |

**Usage ratio (60/30/10 rule):**
- 60% Paper White / Warm Cream (backgrounds)
- 30% Charcoal Slate (text, nav, footer, photography treatment)
- 10% Copper / Pine / Brass (accents, CTAs, badges) — copper carries the CTA weight; pine and brass are used only for badges, ratings, and small highlights.

**Do:**
- Keep large surfaces cream or white.
- Use copper only for things a visitor should click or notice first (primary buttons, phone number, key links).

**Don't:**
- Don't tint whole sections in copper or pine — they're accent colors, not backgrounds.
- Don't introduce red or blue — it pulls the brand back toward the generic "USA contractor" look this is deliberately avoiding.

### 3.3 Typography

| Role | Typeface | Weights | Notes |
|---|---|---|---|
| Display / Headings | **PT Serif** (Google Fonts) | 400, 700 | Formal, trustworthy serif — reads like a well-built institution, not a trend. |
| Body copy | **Source Sans 3** (Google Fonts) | 400, 600 | Soft, highly legible sans-serif for paragraphs, nav, forms, UI. |
| Labels / eyebrows / data | **IBM Plex Mono** (Google Fonts) | 400, 500 | Used only for small uppercase labels, pitch/measurement callouts, form field labels — ties back to the "blueprint" signature. Never used for paragraph text. |

**Type scale (desktop / mobile):**

| Style | Size (desktop) | Size (mobile) | Weight | Line-height |
|---|---|---|---|---|
| Display | 56px / 3.5rem | 36px | PT Serif 700 | 1.1 |
| H1 | 44px / 2.75rem | 32px | PT Serif 700 | 1.15 |
| H2 | 32px / 2rem | 26px | PT Serif 700 | 1.2 |
| H3 | 24px / 1.5rem | 20px | PT Serif 700 | 1.3 |
| H4 | 20px / 1.25rem | 18px | Source Sans 3 600 | 1.4 |
| Body Large | 18px | 17px | Source Sans 3 400 | 1.6 |
| Body | 16px | 16px | Source Sans 3 400 | 1.6 |
| Small / Caption | 14px | 13px | Source Sans 3 400 | 1.5 |
| Eyebrow / Label | 12px | 12px | IBM Plex Mono 500, uppercase, +0.08em tracking | 1.4 |

**Google Fonts import:**
```html
<link href="https://fonts.googleapis.com/css2?family=PT+Serif:wght@400;700&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### 3.4 Signature motif — the Pitch Line

A single recurring detail, used sparingly:
- A thin 1px diagonal line (roughly 30°) with a short perpendicular tick at one end and a small mono-font label such as `6:12` or `24°` at the other.
- Used as: a divider between major sections instead of a plain `<hr>`; a corner mark on project photos (like a blueprint registration mark, top-left and bottom-right corners only); a subtle hover detail on service cards.
- Never animated aggressively — a slow fade-in on scroll is enough. This is the one "signature" element; everything else stays quiet.

### 3.5 Iconography
- Line icons only, 1.5px stroke, no fill, rounded joins — never flat-color clip-art icons.
- Icon set suggestion: [Lucide Icons](https://lucide.dev) (open source, consistent stroke weight).
- Icons always paired with a text label — never used alone as the only wayfinding.

### 3.6 Photography style
- Real job-site and crew photography over stock where possible (this is what builds trust in this industry).
- Warm, slightly desaturated color grade to match the cream/copper palette — avoid cold blue-white daylight photos.
- Before/after pairs shown side by side with a thin hairline divider, not a slider gimmick, for both web and print.
- Crop photography to consistent aspect ratios: 4:3 for project photos, 1:1 for team/testimonial avatars, 16:9 for hero banners.

### 3.7 Logo guidance (if you don't have one yet)
- A wordmark in PT Serif Bold, charcoal, with a small pitch-line mark integrated (e.g., replacing the crossbar of a letter, or sitting above the company name like a roofline).
- Keep it one color for stationery/embroidery use (charcoal or white), full palette version for digital only.
- Clear space: minimum padding around the logo equal to the height of its own lettermark.
- Do not stretch, rotate, add drop shadows, or place on busy photography without a solid-color scrim behind it.

---

## 4. Layout System

### 4.1 Grid & spacing
- **Base unit:** 8px. All padding/margin values are multiples of 8 (4px allowed for tight inline spacing only).
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (px)
- **Container max-width:** 1200px content, 1280px with 40px side padding on desktop.
- **Columns:** 12-column grid on desktop, 4-column on mobile, 24px gutters.

### 4.2 Breakpoints

| Name | Range |
|---|---|
| Mobile | up to 639px |
| Tablet | 640px – 1023px |
| Desktop | 1024px – 1439px |
| Wide | 1440px+ |

### 4.3 Corner radius & elevation
- Cards & buttons: 6px radius (slightly rounded, not pill-shaped — keeps the formal tone).
- Shadows: one soft shadow only — `0 4px 16px rgba(35,43,49,0.08)` — no heavy drop shadows.
- Borders: 1px `--color-line` instead of shadows wherever possible; this reads more formal/architectural.

---

## 5. Website Structure (page-by-page content blueprint)

### 5.1 Homepage
1. **Header/Nav** — Logo left · Services / About / Service Areas / Reviews / Contact · phone number + "Free Inspection" button right. Sticky on scroll.
2. **Hero** — Eyebrow label ("LICENSED · INSURED · [X] YEARS IN [REGION]"), H1 promise, one-sentence support copy, primary CTA ("Schedule a Free Inspection") + phone link, hero photo of real crew/roof work with pitch-line corner mark.
3. **Trust bar** — Manufacturer badges (GAF/Owens Corning/CertainTeed/etc.), BBB rating, "Licensed & Insured," Google star rating — single quiet row, grayscale logos.
4. **Services grid** — 6–8 cards: Residential Roofing, Commercial Roofing, Roof Replacement, Roof Repair, Roof Maintenance & Inspection, Storm & Hail Damage / Insurance Restoration, Gutters & Downspouts, New Construction/Sheet Metal. Each: icon, title, 1–2 line description, "Learn more" link.
5. **Mission/About band** — Short mission statement + 3 value chips (Craftsmanship / Integrity / Safety), photo of team.
6. **Why [Company Name]** — 4-point differentiator list: Free written estimates, Manufacturer-certified crews, We work directly with your insurance adjuster, Workmanship warranty.
7. **Process** — "How it works": Inspect → Estimate → Schedule → Install → Final Walkthrough (this is a genuine sequence, so numbering is appropriate here).
8. **Service area** — Simple map graphic + list of cities/counties served.
9. **Reviews** — 3–4 pull-quotes with name, location, star rating; link to full Google reviews.
10. **Gallery preview** — 4–6 before/after project photos, link to full gallery/portfolio page.
11. **CTA band** — Full-width cream-on-charcoal (inverted) band: "Get a Free Roof Inspection" + form or phone number.
12. **Footer** — Logo, short mission line, services list, service areas, contact info + map embed, social icons, licenses/BBB seal, copyright.

### 5.2 Other pages
- **About** — founding story, mission/vision in full, team bios/photos, certifications & licenses.
- **Services (individual pages)** — one per service, same template: hero image, description, what's included, related FAQs, CTA.
- **Service Areas** — full list/map, optionally one landing page per city for SEO.
- **Gallery / Portfolio** — filterable before/after project grid.
- **Reviews** — embedded Google review widget + written testimonials.
- **Blog / Resource Center** — maintenance tips, "signs you need a roof replacement," insurance-claim guides.
- **Contact** — form (name, phone, email, address, message), map embed, office hours, emergency/storm-damage contact note.

---

## 6. UI Components

### 6.1 Buttons
- **Primary:** copper fill (`#A65A34`), white text, PT-free (Source Sans 600), 6px radius, hover → `#824529`.
- **Secondary:** transparent fill, 1.5px charcoal border, charcoal text, hover → charcoal fill/white text.
- **Ghost/link:** copper text, underline on hover only.
- Minimum tap target: 44×44px.

### 6.2 Cards
- White background on cream page, 1px hairline border, 6px radius, 24px internal padding, soft single shadow on hover only.
- Service cards: icon top-left, H4 title, body-small description, pitch-line tick appears bottom-right on hover.

### 6.3 Forms
- Labels in IBM Plex Mono, 12px, uppercase, above each field (ties to the blueprint/spec-sheet motif).
- Inputs: white background, 1px hairline border, 6px radius, copper border + subtle ring on focus.
- Always show a phone number as an equally-weighted alternative to the form ("Prefer to talk? Call (xxx) xxx-xxxx").

### 6.4 Trust badges
- Grayscale by default, full color on hover — keeps the trust bar quiet and formal instead of looking like a logo soup.

### 6.5 Testimonial card
- Quotation mark in copper, PT Serif italic quote text, name + location in Source Sans 600, star rating in brass gold.

---

## 7. Social Media Design System

Even if social isn't built yet, keep these consistent with the web system so everything feels like one brand.

### 7.1 Profile setup
- **Profile photo:** logo mark (not full wordmark) on charcoal or white background, centered with even padding.
- **Cover/banner (Facebook/LinkedIn):** hero photo + charcoal gradient scrim at bottom-left with wordmark + tagline.

### 7.2 Post templates (all 1080×1080 for feed, 1080×1350 for portrait feed posts)
1. **Before/After** — two photos split diagonally or side-by-side with a thin cream divider and pitch-line tick at the seam; small IBM Plex Mono caption ("BEFORE" / "AFTER").
2. **Tip/Educational post** — cream background, eyebrow label in mono ("ROOF CARE TIP"), PT Serif headline, short body copy, logo mark bottom corner.
3. **Testimonial post** — cream card, brass star row, PT Serif italic quote, customer first name + city, subtle pitch-line corner mark.
4. **Promo/CTA post** — charcoal background (inverted palette), cream headline, copper button-style CTA graphic, phone number in mono.
5. **Team/Job-site post** — full-bleed photo, small charcoal gradient strip at bottom with caption + logo mark, no heavy overlay.

### 7.3 Stories/Reels covers
- Consistent cream or charcoal title card at the start of each: eyebrow label + PT Serif title, 1080×1920.

### 7.4 Caption voice
- Same formal-but-human tone as the web copy. Lead with the useful fact or story, not a sales line. Emojis used sparingly if at all (a single ⛈️ or 🏠 max, never strings of them).

### 7.5 Hashtag/location tagging
- Always include city/service-area tags for local SEO (e.g. #[City]Roofing #[Region]RoofingContractor) plus 2–3 branded/service tags.

---

## 8. Accessibility & Responsiveness
- Minimum text contrast: charcoal (`#232B31`) on cream (`#FAF7F1`) passes AA/AAA; copper text on white passes AA for large text — use copper for buttons/large text, not small body copy.
- All interactive elements need a visible focus ring (2px copper outline, 2px offset).
- Respect `prefers-reduced-motion` — pitch-line and card-hover animations should disable or reduce under this setting.
- All images require descriptive alt text (e.g., "Completed asphalt shingle roof replacement in [City]," not "img_0234").
- Forms: every input has a visible, associated `<label>` — never placeholder-only labels.

---

## 9. Do's and Don'ts

**Do**
- Keep backgrounds cream/white; let copper and pine carry all the "brand feeling."
- Use real project photography as soon as it's available.
- Keep the pitch-line motif rare and quiet — one or two per screen, max.
- Lead every page with a trust signal (license, insurance, years in business, rating).

**Don't**
- Don't default to red/white/blue "contractor" styling — it undercuts the formal, distinctive positioning here.
- Don't stack more than one accent color in the same component.
- Don't use stock photography of generic house exteriors if avoidable — roofing customers respond to real work.
- Don't let the mono/label font bleed into paragraph copy — it's a utility face only.

---

## 10. Asset & File Naming (for handoff / build)

```
/assets
  /logo
    logo-full-color.svg
    logo-charcoal.svg
    logo-white.svg
    logomark-only.svg
  /icons        (Lucide, 1.5px stroke, svg)
  /photography
    /hero
    /projects
      project-[city]-[service]-before.jpg
      project-[city]-[service]-after.jpg
    /team
  /social
    /templates   (Figma/Canva source files)
    /posts       (exported 1080x1080, 1080x1350, 1080x1920)
```

---

## 11. Quick Reference (copy/paste tokens)

```css
:root {
  /* Color */
  --color-bg: #FAF7F1;
  --color-bg-alt: #F1ECE1;
  --color-ink: #232B31;
  --color-slate: #5B6670;
  --color-copper: #A65A34;
  --color-copper-dark: #824529;
  --color-pine: #3F5C4E;
  --color-brass: #B8925B;
  --color-line: #DDD6C9;
  --color-white: #FFFFFF;

  /* Type */
  --font-display: 'PT Serif', Georgia, serif;
  --font-body: 'Source Sans 3', -apple-system, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;

  /* Spacing */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-5: 24px; --space-6: 32px;
  --space-7: 48px; --space-8: 64px; --space-9: 96px; --space-10: 128px;

  /* Radius / shadow */
  --radius: 6px;
  --shadow-card: 0 4px 16px rgba(35, 43, 49, 0.08);
}
```

---

*See `design-system.html` in the same folder for a live, visual version of this system (colors, type specimens, buttons, cards, a sample hero/section, and social post mockups) that you can open directly in a browser.*
