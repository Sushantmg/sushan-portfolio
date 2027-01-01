# sushan-portfolio

Personal site and portfolio for **Sushan Tamang** — full-stack & AI developer from Pokhara, Nepal.

A single-page portfolio with crawlable case files and journal posts, a print-ready
résumé, an in-page knowledge bot, and a keyboard-first command palette.

**Live:** https://sushan-portfolio.vercel.app

---

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4 |
| Motion | Framer Motion, Lenis (smooth scroll) |
| Icons | lucide-react, react-icons |
| Language | TypeScript (strict) |
| SEO | JSON-LD, OpenGraph, Twitter Cards, Sitemap, RSS, robots |

## Routes

| Route | Type | Notes |
| --- | --- | --- |
| `/` | static | The one-pager — hero, about, experience, skills, projects, journal, education & certifications, FAQ, contact |
| `/case/[slug]` | SSG | One page per project (10), with related work and field notes. Also reachable as `#case/<slug>`, which opens the in-page modal |
| `/journal/[slug]` | SSG | One page per build-log entry (4), with scroll-spy table of contents |
| `/journal` | static | Index of every journal entry, grouped by year, with topics and reading times |
| `/cv` | static | Print-ready résumé — "save as PDF" in the toolbar |
| `/feed.xml` | dynamic | RSS feed of the journal, one `<link>` per post |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | dynamic | Generated from the same data as the pages |
| `/api/contact` | dynamic | Contact form handler (Resend, with a `mailto:` fallback) |

## Features

- **Hero** — interactive terminal (`whoami`, `skills --top`, `ls ./projects`,
  `contact --me`) with copy-to-clipboard, tilt photo with lightbox + download,
  magnetic CTAs, live NPT clock and day-progress.
- **Experience** — timeline rail with monogram tiles, linked case files, and a
  "how I work" process strip.
- **Skills** — searchable toolkit (`/` shortcut), clickable chips that filter,
  match highlighting, and "in the wild" project proof links.
- **Projects** — tag filters with counts, curated / A–Z / newest / oldest
  sorting, spotlight-tracking cards, and a case modal with ←/→ keys, touch
  swipe, and ⌘1–9 deep links.
- **Journal** — tag filters, scroll-spy outline, word counts, arrow-key
  article navigation, and keep-reading cards.
- **Education & certifications** — issuer filters with counts and a swipeable
  lightbox with keyboard navigation.
- **FAQ & contact** — animated accordions with `FAQPage` schema, quick-start
  message topics, and a live Pokhara clock.
- **Chatbot** — knowledge bot with transcript search, follow-up chips, voice
  input/output, and section jumps (⌘J).
- **Command palette** — ⌘K navigation, project search, and quick actions
  (copy email, open chat).
- **Shortcuts** — `?` cheatsheet: ⌘K palette, ⌘J chat, `/` skills search,
  `t` back to top, `c` copy email, `1–9` open case files, `←/→` navigate
  articles and modals, `esc` close.
- **Sakura petals** — toggle from the sidebar (persisted); they pause in
  hidden tabs and honor reduced-motion.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # eslint
npm run type-check  # tsc --noEmit
npm run check   # lint + type-check + build (same as CI)
```

Continuous integration (`.github/workflows/ci.yml`) runs lint, type-check, and
production build on every push to `main` and every pull request, using
Node.js 20 with npm cache.

### Environment

Copy `.env.example` (tracked in git — only `.env.local` / secrets are ignored)
to `.env.local`. All three variables are optional — without
`RESEND_API_KEY` the contact form falls back to opening a `mailto:` composer.

```bash
RESEND_API_KEY=      # https://resend.com/api-keys
CONTACT_TO=          # defaults to sushantmg2004@gmail.com
CONTACT_FROM=        # defaults to onboarding@resend.dev
```

`NEXT_PUBLIC_SITE_URL` overrides the canonical origin used for canonical links,
OpenGraph, the sitemap, and RSS. It defaults to the Vercel deployment.

## Content

Everything the site renders lives in `src/lib/data.ts` — profile, skills,
experience, projects (including each project's `year`), notes, education, and
certifications. `src/lib/site.ts` holds the canonical origin. The pages, the
sitemap, the RSS feed, the bot's knowledge, and the JSON-LD are all generated
from that one file, so adding a project or a journal entry is a single edit.

## Accessibility & SEO notes

- Every overlay is a labelled `role="dialog"` with a focus trap, focus restore,
  Escape handling, and a scroll lock.
- The chat transcript is a live region, muted while text streams in so replies
  are announced once rather than on every frame.
- Every homepage section is labelled by its heading (`aria-labelledby`), the
  role rotator and marquee provide static screen-reader summaries, and the
  journal TOC uses scroll-spy with `aria-current`.
- Motion respects `prefers-reduced-motion` throughout (count-ups resolve
  instantly, tilt/magnetic effects disable, petals hide), and the custom
  cursor only engages on fine pointers.
- Canonicals, OpenGraph, and JSON-LD point at the live site — never the repo.
  `Person`, `ProfilePage`, `WebSite`, `SoftwareApplication`,
  `SoftwareSourceCode`, `CreativeWork`, `BlogPosting`, `Blog`, `FAQPage`, and
  `BreadcrumbList` structured data is emitted per page, including each
  project's `dateCreated` year.
- Security headers and static asset caching configured via `next.config.ts`.
- Sitemap `lastModified` dates are derived from the newest journal entry, so
  the sitemap stays stable between deploys until content actually changes.
