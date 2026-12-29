# Foldhaus Website — Agent Rules

## Architecture

This is a **single-page website** with two exceptions: project detail pages and the private `/admin` page.
All home-page content lives in `app/(site)/page.tsx` as a stack of section
components. Each project in `lib/data/projects.json` also gets its own page at
`/projects/[slug]` (`app/(site)/projects/[slug]/page.tsx`).

## Rules

### 1. Single-page only (except project pages)
- Do NOT create new pages under `app/(site)/` other than `projects/[slug]`
- The only routing links allowed are to `/projects/<slug>` (project tiles, "Next project")
- Navigation to home-page sections uses anchor links written as `href="/#section-id"`,
  so they work from project pages too. `SmoothScroll` intercepts them on the home page.

- `/admin` (`app/admin/`) is the private editor. Never link to it from the site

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
- Navbar links: `/#projects`, `/#approach`, `/#about`, `/#services`
- CTA: `/#contact`
- Logo: `/#hero`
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
  project/    ← ProjectGallery (project-page gallery + full-screen viewer)
  admin/      ← the private /admin editor
lib/
  admin/      ← server side of /admin: login, GitHub, publishing
  data/       ← projects.json, project-photos.json, studio.ts (content)
  hooks/      ← useScrollTypewriter
```

### 8. Editing content
- **Project images & text** → the `/admin` page, or `lib/data/projects.json` by hand
  - Array order = order on the home page. Home-page tile uses the first photo, `title`, `location`
  - Project page: `what` / `why` / `how` (arrays of paragraphs) + all photos
  - Progress bar above the project name: `progress` (0–100); 100 shows the "Project completed" style; leave it out to hide the bar
- **/admin** publishes by committing `projects.json`, `project-photos.json` and photos to the branch
  the deployment was built from (`main` on the live site, `dev` on the preview); Vercel then rebuilds.
  - Needs `ADMIN_PASSWORD` and `GITHUB_TOKEN` (fine-grained, this repo, Contents read/write) in Vercel.
    The repository is public: never write either of them in a file
  - Because it commits to `main`, always merge `main` into `dev` before starting new work
- **Project videos, or many photos at once** → one folder per project in `/photos` (not committed), named
  `project N …` (matches `folder: N`) or the project slug, then `npm run photos`. Videos are compressed to
  1280px MP4 with a poster frame (needs the optional `ffmpeg-static` package). It only adds files that were
  never added before (remembered in `scripts/photos-imported.json`) and keeps the order set on `/admin`.
  Commit `public/projects/`, `project-photos.json` and `photos-imported.json`. See `scripts/photos.mjs`.
- **Fonts** → `app/fonts.css` + `public/fonts/` (self-hosted, so builds don't depend on Google)
- **Studio/founder info** → `lib/data/studio.ts`
- **Hero images** → `components/sections/Hero.tsx` → `SLIDES` array
- **Testimonials** → `components/sections/Testimonials.tsx` → `testimonials` array
- **Services** → `components/sections/Services.tsx` → `rows` array

### 9. Do not
- Break the `Reveal` scroll-animation pattern on section headings
- Remove `id` attributes from sections (breaks navbar anchors)
- Add external page routing
- Introduce new UI libraries without discussion
