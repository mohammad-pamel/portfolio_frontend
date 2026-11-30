# Portfolio Frontend

Next.js 16 + Tailwind v4. Public site (server components, cached) plus a full
admin dashboard that manages every module of your Express/Prisma backend.

## Setup

```bash
npm install
cp .env.example .env.local      # set NEXT_PUBLIC_API_BASE_URL
npm run type-check
npm run dev
```

`NEXT_PUBLIC_API_BASE_URL` must include `/api/v1`, for example
`http://localhost:5000/api/v1`. Backend `.env` needs `FRONTEND_URL` set to the
exact frontend origin (CORS), for example `http://localhost:3000`.

Create the admin account with the backend seed script (`npx prisma db seed`),
then open `/admin`.

## Public pages

| Route | What |
| --- | --- |
| `/` | Hero, About, Experience, Skills, Projects, Education, Certificates, Services, Contact |
| `/projects` | All published projects |
| `/projects/[slug]` | Project details |
| `/contact` | Contact section on its own page |

Navbar and footer read your name, title, location, email and social links from the backend.

## Admin dashboard (`/admin`)

| Screen | Backend module |
| --- | --- |
| Dashboard | counts and recent messages |
| Profile | profile text, profile photo, cover image |
| Resume | upload PDFs, choose the active one |
| Social links | social links (WhatsApp, Facebook, LinkedIn, GitHub...) |
| Skills / Skill categories | skills and their groups |
| Experience, Education, Certificates | career data |
| Services, Testimonials | services and client feedback |
| Projects / Project categories | project CRUD, thumbnail, gallery upload, reorder, delete |
| Messages | contact form inbox, archive, delete, email reply |
| Emails | send an email, email history |
| Site settings | key and JSON value pairs |
| Password | change admin password |

### How login works

The admin panel calls the backend through a same-origin path (`/admin-api/*`,
a rewrite in `next.config.ts`). This keeps the login cookies first-party, so
login works in Safari and on any hosting. `src/proxy.ts` redirects visitors
without a login cookie to `/admin/login`. The backend still verifies every
request, and an expired access token is refreshed automatically.

## Writing content

The backend has plain text fields, so a few fields use a simple format.

**Design**: the public site follows the screenshots in `public/ui_design/`
(light and dark theme, indigo accent, mono labels). The theme toggle is in the navbar.

**Profile → About**

```
Intro paragraph about you.

## What I’m doing now
Short text.

## Future goals
Short text.
```
The left column shows the intro paragraphs. The cards on the right come from
the other headings. Optional headings:

- `## Quote` : one line shown as a quote under the intro
- `## Highlights` : bullets written as `Title: short text`, each becomes a card

The small tags come from your skill category names. A "Skill set" card is added
from your featured skills (tick Featured in Skills).

**Project → Details**

```
One or two lines of overview.

## Why I built it
...
## Who it’s for
...
## My responsibilities
- Built the REST API
## Key features
- Something unique about this project
```
Tech used comes from the skills selected on the project.

**Experience → Key responsibilities**: a short summary, then bullet lines
starting with a dash. A last line like `Tech: Next.js, TypeScript, Prisma` shows
the tech chips.

**Education → Description**: a short paragraph. Lines starting with a dash become
the topic list. The Ongoing badge shows when "Currently studying" is ticked.

**Skill category → Subtitle**: the small line under the category name, for
example `UI & Interaction`.

**Testimonials** appear in the Reviews section (name, role, company, photo, rating).

**Social links**: for WhatsApp use `https://wa.me/8801XXXXXXXXX`.

**Images**: certificate, service, experience, education, testimonial and skill
images are uploaded from the admin form (stored on Cloudinary). Nothing needs a URL.

**Skill icons**: icons are matched automatically from the skill name (React,
Next.js, PostgreSQL, Docker...). Upload a custom icon only if one does not show.

**Resume**: the Resume buttons open and download the PDF through the backend
(`/resumes/active/file`), so it always opens in the browser's PDF viewer.

## Folder structure

```
src/
  app/
    (site)/            public pages with navbar and footer
    admin/             login + (panel) dashboard pages
  api/public.api.ts    public endpoints (server side, cached)
  components/
    admin/             all admin UI (client components)
    client/            public client components (mobile menu, contact form)
    layout/            header, footer
    sections/          home page sections
    shared/            small reusable server components
  lib/                 apiClient (public), adminApi (admin), utils, styles
  proxy.ts             admin route guard
  types/
```

## Speed notes

- Public pages render on the server and are cached for 5 minutes (ISR); no loading skeletons.
- If the backend is asleep or down, the last cached page is still served.
- Only the mobile menu and contact form ship JavaScript on public pages. Icons are server-rendered SVG.
- `next/image` for all public images, `priority` only on the hero photo. Two self-hosted fonts.
- Public images must come from `res.cloudinary.com`. Add other hosts in `next.config.ts`.
- Admin code is only loaded on `/admin` routes.

## Deploy

Set `NEXT_PUBLIC_API_BASE_URL` in the host environment **before building** (the
admin rewrite is read at build time). The public contact form posts straight
from the browser to the backend so the backend sees each visitor’s IP for
rate limiting.
