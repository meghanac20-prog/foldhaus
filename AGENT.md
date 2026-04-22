# AGENT.md — Foldhaus Website (Project-level)

> Operational guide for Claude Code working in this repository.
> Read this before touching any code.

---

## 1. What this project is

Portfolio and enquiry site for **Foldhaus**, an architecture & interior design studio in Hyderabad, India, founded by **Ar. Meghana Chowdary**.

- **Domain:** foldhaus.in (registered on GoDaddy)
- **Tagline:** Sculpting Every Corner.
- **Contact:** +91 63022 16373 · foldhausdesign@gmail.com · Hyderabad, Telangana

---

## 2. Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript strict) |
| Styling | Tailwind CSS v4 — brand tokens in `app/globals.css` `@theme` block |
| Images | `next/image` · Cloudinary (`res.cloudinary.com`) for production · Unsplash for dev placeholders |
| Animation | Motion (`motion/react`) · Lenis smooth scroll |
| Forms | React Hook Form + Zod + Resend (transactional email) |
| Spam protection | Upstash Ratelimit (5 req / IP / hour) + honeypot field |
| Hosting | Vercel |

**No Sanity.** Content is in TypeScript data files:
- `lib/data/projects.ts` — project records
- `lib/data/studio.ts` — about/process/press data

When Meghana supplies Cloudinary-hosted images, update the `src` fields in those files.

---

## 3. Brand — non-negotiables

### Colors (never invent new ones)

```
bone:  #EFEAE0   primary background
ink:   #141211   primary text / dark surfaces
stone: #8A8277   warm grey, secondary text
sand:  #C9BFAE   soft accent
umber: #5C4A3A   deep brown, CTA hover
mist:  #D8D3C7   pale surface, dividers
```

### Fonts

- **Display:** Berghan (commercial, web license needed — `.woff2` goes in `app/fonts/`). Falls back to Cormorant Garamond (Google). See `app/fonts.ts` to enable Berghan once the file is in place.
- **Body/UI:** Montserrat (Google Fonts, loaded in `app/fonts.ts`)
- **Never use:** Inter, Roboto, Poppins, Space Grotesk.

### Typography rules

- All display text, H1–H2, and the logo are **lowercase** with a trailing period.
- Eyebrow/label text: `type-eyebrow` class → `UPPERCASE · tracked · 0.18em`.
- `type-display` class → display font, lowercase, `-0.02em` tracking.

### Logo

Primary wordmark: `foldhaus.` in display font. On dark: `text-bone`. On light: `text-ink`.

---

## 4. Directory structure

```
app/
  (site)/
    layout.tsx              ← Header + Footer + Lenis wrapper
    page.tsx                ← Home
    work/
      page.tsx              ← /work index (server) + WorkGrid.tsx (client filter)
      [slug]/page.tsx       ← Project detail
    studio/page.tsx
    contact/
      page.tsx
      ContactForm.tsx       ← 'use client' form
  api/contact/route.ts      ← POST → Resend email
  fonts.ts                  ← Font config
  globals.css               ← @theme brand tokens
  layout.tsx                ← Root layout (applies fonts)

components/
  layout/Header.tsx Footer.tsx
  project/ProjectCard.tsx ProjectGallery.tsx SpecsPanel.tsx
  motion/SmoothScroll.tsx Reveal.tsx
  ui/Button.tsx

lib/
  types.ts                  ← Project, GalleryImage, TeamMember, PressItem
  data/projects.ts          ← All project records + helper functions
  data/studio.ts            ← Studio meta, process steps, press, team
  utils.ts
```

---

## 5. Adding a new project

Edit `lib/data/projects.ts`. Add a new object to the `projects` array following the existing schema.

Required fields: `slug`, `title`, `category`, `location`, `year`, `area`, `status`, `heroImage`, `heroImageAlt`, `summary`, `narrative`, `gallery`, `featured`, `order`.

For Cloudinary images use: `https://res.cloudinary.com/<cloud_name>/image/upload/<public_id>`

Set `featured: true` (and a low `order`) for homepage display (max 3 featured).

---

## 6. Adding Berghan font

1. Obtain the web `.woff2` file from the font vendor (Meghana's purchased license).
2. Copy to `app/fonts/Berghan-Regular.woff2`.
3. In `app/fonts.ts`, uncomment the `berghan` export and remove the `cormorant` export.
4. In `app/layout.tsx`, swap `cormorant.variable` for `berghan.variable`.

---

## 7. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```
RESEND_API_KEY          ← Resend dashboard
CONTACT_FORM_TO         ← foldhausdesign@gmail.com
UPSTASH_REDIS_REST_URL  ← Upstash console
UPSTASH_REDIS_REST_TOKEN
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
NEXT_PUBLIC_SITE_URL=https://foldhaus.in
```

The contact form and rate-limiting gracefully degrade when env vars are absent (useful for local dev without Redis).

---

## 8. Content placeholders

All copy marked `[Placeholder — to be written with Meghana]` must be replaced before launch. Search the repo:

```bash
grep -r "Placeholder" lib/data/
```

---

## 9. Quality bar

- TypeScript strict — no `any`.
- No hydration warnings. All interactive components are `'use client'`; all data-fetching is server-side.
- `prefers-reduced-motion` is respected via the global CSS rule in `globals.css`.
- WCAG AA contrast on all text/background combinations.
- Responsive 360 px → 2560 px.
- Lighthouse ≥ 95 Performance on mobile before launch.

---

## 10. Deployment

Host: Vercel. Connect `foldhaus.in` domain in Vercel dashboard after first push.

```bash
npm run build   # must pass before any PR merge
npm run lint
```

No Sanity webhooks needed — content is static. Redeployment on Vercel happens on every push to `main`.

---

## 11. Tone & voice (for any copy)

- Spare, confident, literary. Short sentences. Architectural verbs: *cast, frame, fold, anchor, hold.*
- Never: "transform your space", "dream home", marketing superlatives.
- Headlines and titles: lowercase with trailing period.
- Labels and eyebrows: UPPERCASE WITH TRACKING.
- If copy isn't ready, write `[Placeholder — to be written with Meghana]`.
