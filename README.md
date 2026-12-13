# abdillamit.dev

Portfolio of Abdillamit Mamytov, Full-Stack engineer from Bishkek.
Russian, English and Kyrgyz.

The site is itself a demo of the stack:

- **Next.js 16** (App Router), **TypeScript** strict, **Tailwind CSS 4**
- **next-intl** for `/ru`, `/en` and `/ky`
- **Payload CMS 3** inside the same Next.js app: admin panel, Postgres on Neon, uploads to S3
- **React Three Fiber** for the 3D scene, **GSAP ScrollTrigger**, **Framer Motion**, **Lenis**, **Lottie**
- Deployed on **Vercel**

The work goes in stages: skeleton and i18n → Payload and the database →
home page with 3D → projects and page transitions → contact form → SEO
and performance.

## Run locally

Node.js 22.23.4+ or 24.22.1+ (what Payload needs).

```bash
cp .env.example .env.local   # fill in the values
npm install
npm run migrate              # create the tables
npm run seed                 # starting projects and the blog post
npm run dev
```

The site opens on http://localhost:3000 and redirects to your browser
language (`/ru` by default). The admin panel is on
http://localhost:3000/admin: the first account you create there becomes
the admin.

For a local database either use a separate Neon branch or Docker:

```bash
docker run -d --name abdillamit-db -p 5432:5432 \
  -e POSTGRES_USER=payload -e POSTGRES_PASSWORD=payload -e POSTGRES_DB=abdillamit \
  postgres:16
# DATABASE_URI=postgresql://payload:payload@localhost:5432/abdillamit
```

Without `S3_BUCKET` uploads are saved to the local `media/` folder.

## Running without a database

Without `DATABASE_URI` and `PAYLOAD_SECRET` the site still builds and runs:
pages read the starting projects (`src/payload/seed-data.ts`) and posts
(`content/blog`) straight from the repository, `/admin` redirects to the
home page, the build skips `payload migrate`, and the contact page shows
only direct contacts. Set both variables (and run `npm run seed` once) to
switch to Payload: nothing else changes.

On Vercel without `NEXT_PUBLIC_SITE_URL` canonical links use the
project's production address (`VERCEL_PROJECT_PRODUCTION_URL`).

## Content (Payload CMS)

| Collection | What it holds                                                                  |
| ---------- | ------------------------------------------------------------------------------ |
| Projects   | title, summary, description, role per language; slug, cover, gallery, stack, links, order; draft or published |
| Posts      | blog posts, one document for all three languages                               |
| Media      | images with alt text per language; sizes 480, 1080, 1920 and 1200×630 for Open Graph |
| Messages   | contact form messages; only admins can read them                               |
| Users      | admin (everything) and editor (content only)                                   |

Pages read content through the Local API in server components
(`src/lib/payload.ts`); visitors only see published documents.

When you change a collection:

```bash
npm run migrate:create       # writes a migration to src/migrations
npm run generate:types       # updates src/payload-types.ts
npm run generate:importmap   # after adding admin components or plugins
```

Commit the migration. On Vercel `vercel-build` runs `payload migrate`
before `next build`, so the production database is updated on deploy.

### Uploads to S3 or Cloudflare R2

The browser uploads files straight to the bucket (Vercel limits a
request to 4.5 MB), so the bucket needs a CORS rule:

```json
[
  {
    "AllowedOrigins": ["https://abdillamit.dev", "http://localhost:3000"],
    "AllowedMethods": ["GET", "PUT"],
    "AllowedHeaders": ["*"]
  }
]
```

With `S3_PUBLIC_URL` (a public bucket or a custom domain) images are
served straight from it; without it they go through `/api/media`.

## Structure

```
src/
├─ app/(frontend)/[locale]/   pages of the site
├─ app/(payload)/             admin panel and API
├─ payload/                   collections, access rules, seed
├─ payload.config.ts          Payload config
├─ payload-types.ts           generated types
├─ migrations/                database migrations
├─ components/three/          the "Galaxy" on the first screen (React Three Fiber)
├─ components/motion/         Lenis, GSAP reveals and counters, page transitions,
│                             tilt cards, magnetic buttons, the Lottie tick
├─ components/terminal/       the terminal from the old site (~ or Ctrl+K)
├─ components/ui/             header, footer, cards, contact form
├─ i18n/                      locales and navigation
├─ lib/                       site facts and helpers
└─ proxy.ts                   adds the locale to page URLs
messages/                     interface texts: ru, en, ky
content/blog/                 posts from the old Astro site, source for `npm run seed`
public/hero/                  still frames of the galaxy, shown until the 3D loads
public/cv/                    resume PDFs (RU, EN)
```

Texts live in `messages/*.json`; Russian is the source, the other two
files must have the same keys. Project texts live in Payload; the
starting ones are in `src/payload/seed-data.ts`.

## Pages

| Page            | Content                                                                    |
| --------------- | -------------------------------------------------------------------------- |
| `/`             | 3D galaxy, stack line, numbers, projects from the CMS, short bio, newest post |
| `/projects`     | projects as cards or a list (the cover follows the cursor)                 |
| `/projects/:slug` | facts, cover, what it is, what I did, how it is built, screenshots       |
| `/about`        | story, journey, resume with a PDF, stack, mentoring                        |
| `/blog`, `/blog/:slug` | posts from the CMS                                                  |
| `/contact`      | contacts and a form that saves to Messages (3 messages per 10 minutes)     |

Motion follows "reduce motion": no 3D (a still frame instead), no smooth
scroll, no page transitions; everything is visible without JavaScript.
Phones get a lighter scene (fewer points, lower resolution); weak phones
and data saver get the still frame.
