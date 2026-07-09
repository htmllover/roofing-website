# USA Home Roofing & Exteriors — New Sitemap (v1.0)

*Redesign scope: usahome-roof.com — San Antonio & Austin, TX. GAF Master Elite contractor.*
*Built around 3 ICPs: **Homeowners** (residential customers), **Commercial Property Owners/Managers**, **B2B Trade Partners** (agents, adjusters, GCs, PMs referring work).*

---

## 1. What we're keeping, cutting, and why

The current site has good underlying content — it's just spread across too many thin pages. Simplifying for a clearer build:

**Keep (consolidate into fewer, stronger pages):**
- Residential + Commercial service split (Replacement / Repair / Inspection & Maintenance / Storm & Insurance) — this maps directly to two of your three ICPs.
- Storm damage & insurance claim assistance — a genuine differentiator, keep prominent.
- GAF Master Elite certification, BBB A+, reviews — core trust signals, keep visible sitewide, not buried on one page.
- Financing, Reviews, Project Gallery, Service Areas, Blog.
- Siding, painting, windows — real revenue lines, just consolidated under one "Exteriors" hub instead of scattered links.

**Cut or fold in (removing "random content" and thin pages):**
- 6 separate **Roof Type** pages (Built-Up, Asphalt, Clay Tile, Metal, TPO, Flat) → fold into a single **Roofing Materials** reference block inside Residential/Commercial Replacement pages. Not worth 6 standalone URLs.
- Duplicate **Windows** page (`/windows/` vs `/window-replacement/`) → one page.
- Standalone **GAF Solar Roof** page → becomes a feature section inside Residential Roofing, not a nav item (it's a differentiator, not a distinct service line yet).
- Individual **city landing pages** (New Braunfels, Bulverde, Marble Falls, Shavano Park, Hollywood Park, etc.) → collapse into one **Service Areas** page with a map + list. (You can still generate these as SEO-only pages later if needed — they just don't belong in the primary sitemap/nav.)
- No new "resources," partner logos, or outbound links unrelated to getting a quote or understanding the company — nothing that isn't Home, About, Services, Proof, or Contact.

**Add (new, to serve the 3rd ICP that didn't exist before):**
- A dedicated **Partners** hub for insurance agents/adjusters, real estate agents, general contractors, and property management companies who refer or subcontract work — this ICP had no home on the old site at all.

---

## 2. Sitemap tree

```
USA Home Roofing & Exteriors
│
├── Home
│
├── Residential Roofing  ─────────────────────  [ICP: Homeowners]
│   ├── Roof Replacement
│   ├── Roof Repair
│   ├── Roof Inspection & Maintenance (Tune-Ups)
│   ├── Storm Damage & Insurance Claims
│   └── Financing Options
│
├── Commercial Roofing  ──────────────────────  [ICP: Commercial Property Owners/Managers]
│   ├── Commercial Roof Replacement
│   ├── Commercial Roof Repair
│   ├── Commercial Inspection & Maintenance Programs
│   └── Commercial Storm Damage
│
├── Exteriors
│   ├── Siding & Painting
│   └── Windows
│
├── Partners  ─────────────────────────────────  [ICP: B2B Trade Partners]
│   ├── Insurance Agents & Adjusters
│   ├── Real Estate Agents & Property Managers
│   └── General Contractors & Subcontractors
│
├── About Us
│   ├── Why Us (values, process, certifications)
│   ├── Project Gallery
│   └── Reviews & Awards
│
├── Service Areas
│
├── Blog
│
└── Contact Us
    ├── Get a Free Estimate (form)
    └── Office Locations (San Antonio / Austin)

Footer (sitewide, not primary nav):
Licenses & Accreditations (BBB, GAF, Angi, HomeAdvisor) · Service Areas list · Both office
addresses & phones · Social links · Privacy Policy · Terms of Service
```

---

## 3. Primary navigation (what actually shows in the header)

Keep the header to 6 items max — this is the biggest visible change from the old megamenu:

```
[Logo]   Residential   Commercial   Exteriors   Partners   About Us   Blog        [Phone] [Free Estimate →]
```

- **Residential**, **Commercial**, and **Partners** are the three ICP entry points — someone should be able to self-select in one click from the header.
- **Exteriors** stays because it's real service revenue, but it's secondary — smaller dropdown, no sub-navigation needed beyond its two pages.
- **Service Areas**, **Reviews**, **Financing**, and **Gallery** move into **About Us** or the footer rather than cluttering the top nav — they support a decision, they don't start one.
- **Contact / Free Estimate** stays as the one persistent button in the header, on every page.

---

## 4. ICP → page mapping

| ICP | Entry point | What they need to see | Primary CTA |
|---|---|---|---|
| **Homeowner (Customer)** | Home → Residential Roofing | Replacement/repair/inspection detail, storm & insurance help, financing, reviews, "no money down / zero pressure" process | Free Estimate / Free Inspection |
| **Commercial Property Owner/Manager** | Home → Commercial Roofing | Minimal-disruption repair, maintenance programs (multi-property/portfolio friendly), storm response, commercial-specific case studies | Request a Commercial Assessment |
| **B2B Trade Partner** (insurance agents, real estate agents, GCs, PMs) | Home → Partners | How referrals/subcontracting work, what's in it for their client or business, direct contact for partnership inquiries — **not** a hard sales pitch | Become a Partner / Contact Our Partnerships Team |

---

## 5. Page-level content notes

### Home
One page, all three ICPs represented above the fold or in the first scroll — e.g., a simple 3-tile "I'm a homeowner / I own or manage a commercial property / I'm an industry partner" selector under the hero, instead of forcing everyone through one generic homeowner-first flow. Then: trust bar (GAF Master Elite, BBB A+, years in business), core services grid, why-us summary, reviews preview, blog preview (2–3 posts max), footer.

### Residential Roofing (hub) + 4 subpages
Hub page briefly introduces all four services with cards linking out. Each subpage keeps the direct, plain-spoken copy style already on the live site ("no band-aid patch-up jobs," "one way — RIGHT") — that voice is a genuine asset, keep it.

### Commercial Roofing (hub) + 4 subpages
Same structure as residential, but copy shifts to what commercial decision-makers actually care about: minimizing business disruption, portfolio/multi-site maintenance, documentation for asset managers, and faster response on storm claims.

### Exteriors
One hub page with two sections (Siding & Painting / Windows) rather than three separate nav-level pages — these are add-on services, not the core identity of the business, so they shouldn't compete with roofing for nav space.

### Partners *(new)*
- Short explanation of who this page is for and why (three cards: Insurance Agents & Adjusters / Real Estate & Property Managers / General Contractors & Subcontractors).
- What partnering looks like in practice (referral process, subcontracting, or co-managed insurance claims — whichever is actually true for your business).
- A separate contact form from the homeowner "Free Estimate" form — partners don't want to be routed through a residential lead form.

### About Us
Merge "Why Us," certifications (GAF Master Elite, BBB A+), and core values into one well-written page instead of splitting values across anchor-linked sections. Project Gallery and Reviews & Awards can be sub-sections of this page or their own short pages linked from it — either works, just don't leave them orphaned in the old "About Us" dropdown with five other items.

### Service Areas
One page: short intro, a single map, and a clean list of cities/counties served (San Antonio, Austin, New Braunfels, Bulverde, Marble Falls, Shavano Park, Hollywood Park, Bexar/Comal/Guadalupe/Medina counties). No individual city pages in the primary sitemap.

### Blog
Keep — it's genuinely useful, well-populated content. Just drop the "Recent / Popular / Case Studies" triple-tab clutter on the blog index in favor of simple categories (Roofing Tips, Storm & Insurance, Case Studies, Windows & Exteriors).

### Contact Us
One clear form (name, phone, email, zip, "how can we help") plus both office addresses/phones, hours, and a map — same as today, just cleaned up visually per the design system.

---

## 6. What this fixes vs. the current site

- **Old:** one generic homeowner-first funnel, commercial and partner audiences buried or absent.
  **New:** three visible front doors, one per ICP, from the homepage down.
- **Old:** ~30+ indexed pages including thin, near-duplicate content (6 roof-type pages, duplicate windows page, a dozen city pages).
  **New:** ~20 focused pages, each with a real reason to exist.
- **Old:** trust signals (GAF, BBB) mentioned but scattered.
  **New:** trust bar present sitewide, not just on one hero banner.
