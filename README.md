# Foldhaus website

Portfolio site of Foldhaus, an interior architecture studio in Hyderabad. Live at [foldhaus.in](https://foldhaus.in).

Built with Next.js, Tailwind CSS and Motion, hosted on Vercel.

## Run it on your computer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # check that it builds before pushing
```

## Publish

- Push to `dev`: updates the test site.
- Merge `dev` into `main`: updates the live site.
- The admin page saves straight to `main`, so run `git pull origin main` on `dev` before starting new work.

## Edit projects

Use `/admin` on the live site for text, photos and new projects. For videos, put the files in `/photos` and run `npm run photos`.

`/admin` needs two environment variables in Vercel: `ADMIN_PASSWORD` and `GITHUB_TOKEN`. Never write them in a file: this repository is public.

See [AGENTS.md](AGENTS.md) for how the code is organised and where each piece of content lives.
