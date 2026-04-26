# Foldhaus Website — Agent Rules

## Architecture

This is a **single-page website**. All content lives in `app/(site)/page.tsx`
as a stack of section components. There are no sub-pages.

## Rules

### 1. Single-page only
- Do NOT create new pages under `app/(site)/`
- Do NOT add `<Link href="/some-page">` routing links
- All navigation must use anchor links (`href="#section-id"`)

### 2. All new features = new sections
- Every new content block must be a self-contained component in `components/sections/`
- Add the new section to `app/(site)/page.tsx` in the correct order
- Give it a unique `id` attribute for anchor navigation

### 3. Section order (current)
1. `<Hero />`         — `#hero`
2. `<Marquee />`      — (no anchor)
3. `<Philosophy />`   — `#philosophy`
4. `<FeaturedProjects />` — `#projects`
5. `<Approach />`     — `#approach`
6. `<About />`        — `#about`
7. `<Services />`     — `#services`
8. `<Testimonials />` — (no anchor)
9. `<Contact />`      — `#contact`

### 4. Navbar anchors
- Navbar links: `#projects`, `#approach`, `#about`, `#services`
- CTA: `#contact`
- Logo: `#hero`
- Edit in `components/layout/Navbar.tsx` — `NAV_LINKS` array

### 5. Spacing system (8px base)
| Token    | Value  | Tailwind   |
|----------|--------|------------|
| xs       | 8px    | `p-2`      |
| sm       | 16px   | `mt-4`     |
| md       | 32px   | `mt-8`     |
| lg       | 40px   | `mt-10`    |
| xl       | 64px   | `mt-16`    |
| section  | 96px   | `py-24`    |
| section+ | 120px  | `py-[120px]`|

### 6. Design tokens
| Name      | Hex       | Usage                     |
|-----------|-----------|---------------------------|
| ink       | `#141413` | Primary text, dark bg     |
| paper     | `#F7F7F7` | Page background           |
| charcoal  | `#3E3E3D` | Secondary text            |
| teal      | `#374D55` | Accent, CTA               |
| teal-dark | `#4A6070` | Hero typewriter           |
| cream     | `#E0DCD6` | Image placeholders, hover |
| blush     | `#EADCD8` | Dark section accents      |

### 7. Component structure
```
components/
  sections/   ← all page sections (edit here)
  layout/     ← Navbar, Footer
  motion/     ← Reveal, SmoothScroll
lib/
  data/       ← projects.ts, studio.ts (edit content here)
  hooks/      ← useScrollTypewriter
```

### 8. Editing content
- **Project images & text** → `lib/data/projects.ts`
- **Studio/founder info** → `lib/data/studio.ts`
- **Hero images** → `components/sections/Hero.tsx` → `SLIDES` array
- **Testimonials** → `components/sections/Testimonials.tsx` → `testimonials` array
- **Services** → `components/sections/Services.tsx` → `rows` array

### 9. Do not
- Break the `Reveal` scroll-animation pattern on section headings
- Remove `id` attributes from sections (breaks navbar anchors)
- Add external page routing
- Introduce new UI libraries without discussion
