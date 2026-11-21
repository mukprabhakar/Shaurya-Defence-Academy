# Aharada Defence Academy

Public website and admin panel for a defence-preparation academy. Every page —
examinations, programs, fees, the cadet handbook, gallery, blog, news and the
admission enquiry inbox — is managed from the admin panel and stored in MySQL.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, React 18, TypeScript) |
| Styling | Tailwind CSS |
| Data | MySQL 8 + Prisma 6 |
| Auth | HMAC-signed httpOnly session cookie, scrypt password hashes |
| 3D | react-three-fiber (dynamically imported, client only) |

## Setup

```bash
npm install                 # also runs prisma generate
npm run db:push             # create/update tables
npm run db:seed             # write the default content (only when empty)
npm run dev                 # http://localhost:3000
```

`npm run db:seed -- --force` wipes the content tables and reseeds them. It never
touches enquiries.

### Environment

Copy `.env.example` to `.env` and fill it in. `.env` is gitignored.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | MySQL connection string used by Prisma |
| `AUTH_SECRET` | ≥32 characters, signs the admin session cookie (`npm run secret`) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | Super Admin account |
| `MANAGING_LEAD_EMAIL`, `MANAGING_LEAD_PASSWORD_HASH` | Managing Lead account |
| `BLOG_EDITOR_EMAIL`, `BLOG_EDITOR_PASSWORD_HASH` | Blog Editor account |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (also editable in the admin panel) |
| `ENQUIRY_WEBHOOK_URL` | Optional POST endpoint that receives enquiries |
| `ENQUIRY_NOTIFY_EMAIL` | Where new-enquiry emails are sent (comma separated; defaults to `ADMIN_EMAIL`) |
| `MAIL_FROM` | Sender line for notification emails, e.g. `Aharada Defence Academy <no-reply@yourdomain.com>` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | SMTP mailbox used to send the alert (any Hostinger/GoDaddy mailbox works) |
| `RESEND_API_KEY` | Alternative to SMTP: Resend HTTPS API key, used when `SMTP_HOST` is empty |

Generate a password hash with:

```bash
npm run hash:password -- "a long password"
```

Outside production the three demo accounts exist with the passwords documented
under [Admin login](#admin-login-development). In production every account must
come from the environment and `AUTH_SECRET` must be set, or the app refuses to
sign sessions.

## Admin login (development)

Open `http://localhost:3000/admin/login` after `npm run db:seed`.

| Role | Email | Password |
|---|---|---|
| Super Admin | `admin@aharada-defence.example` | `Aharada@2026` |
| Managing Lead | `lead@aharada-defence.example` | `Aharada@Lead2026` |
| Blog Editor | `editor@aharada-defence.example` | `Aharada@Blog2026` |

These are development-only defaults from `lib/admin/auth.ts`; they are not
created when `NODE_ENV=production`. To use your own account, set
`ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` (and the `MANAGING_LEAD_*` /
`BLOG_EDITOR_*` pairs) in `.env` — `npm run hash:password -- "your password"`
prints the hash. Changing an account takes effect on the next request, and a
password change invalidates nothing until the 8-hour session cookie expires.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js development, production build, production server |
| `npm run lint` | ESLint (`next/core-web-vitals`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Unit tests for eligibility logic, JSON-LD escaping, password hashing and login throttling |
| `npm run db:push` | Apply the Prisma schema |
| `npm run db:seed` | Seed default content |
| `npm run db:studio` | Browse the database |

Stop the dev server before `npm run build` on Windows: `prisma generate`
rewrites the query-engine DLL, which the running server holds open.

## Architecture

```
app/                 routes (public pages, /admin, /api/enquiry)
components/          UI, admin form fields, three.js scenes
lib/content/         content model, seed data, Prisma-backed store
lib/admin/           auth, roles, collection definitions
prisma/              schema and seed script
tests/               node:test suites
```

**Content store.** `lib/content/store.ts` reads every collection from MySQL in
one parallel batch and caches it under the `content` tag. Admin writes and the
enquiry endpoint call `revalidateTag("content")`, so a save is visible on the
next request without a rebuild. Each save rewrites only the collection that
changed, inside a transaction.

**Editable page copy.** Every public page (fees, handbook, programs, exams,
admission, physical training, about, results, gallery, blog, news, team,
eligibility calculator) reads its eyebrow, headline, intro and section headings
from the **Page copy** collection in the admin panel. Records are looked up by a
`pageKey` (`fees`, `handbook`, …); a deleted or renamed record falls back to the
wording shipped in `lib/content/page-copy.ts`, so a page never renders empty.
Headlines are stored one line per row and rendered by `<HeadlineLines />`.

**Footer social links.** Facebook, LinkedIn, Instagram, YouTube and X (Twitter)
profiles are set in **Admin → Site settings** (`socialFacebook`, `socialLinkedin`,
`socialInstagram`, `socialYoutube`, `socialTwitter`). Each non-empty URL renders
its icon in the footer; blank fields hide that icon. Only `http://` and `https://`
values are accepted, so a mistyped entry cannot become a `javascript:` link.

**Roles.** Super Admin sees everything; Managing Lead edits all content except
leadership desks and site settings; Blog Editor edits blog posts and news only.
The same role map filters the navigation and guards every page and server
action.

**Rate limiting.** Public submissions are limited per client address (enquiries
and admission forms: 5 per 10 minutes) and every `/api/*` request passes through
a 60-requests-per-minute global limiter in `middleware.ts`. Responses carry
`X-RateLimit-*` headers and `Retry-After` on a 429. The client address is read
from `X-Forwarded-For` at the right (proxy-appended) end, never the left edge a
client can forge; set `TRUSTED_PROXY_COUNT` to the number of reverse proxies in
front of the app (default `1`). Counters live in process memory, so a
horizontally scaled deployment enforces the limit per instance — a shared store
(Redis) is the upgrade path. Admin login adds its own dual-tier throttle: five
failures lock the account across every IP, ten failures lock the source address.

**Security notes.** Admin sessions are HMAC-signed httpOnly cookies with an
8-hour expiry; passwords are verified as scrypt hashes in constant time; login
is throttled to five failures per address and email per 15 minutes. Every
response carries a Content-Security-Policy, HSTS, `X-Frame-Options: DENY`,
`X-Content-Type-Options: nosniff`, a referrer policy and a permissions policy.
The enquiry API enforces a JSON content type, a 16 KB body limit, a honeypot and
server-side validation. JSON-LD blocks are escaped so editor content cannot
break out of the script tag.

## Deployment

1. Provision MySQL and a database-scoped user (no global privileges).
2. Set the environment variables above.
3. `npm ci && npm run db:push && npm run db:seed` (seed only on first deploy).
4. `npm run build && npm run start`.

Preview/production hosts must terminate TLS; the session cookie is `secure` in
production and HSTS is sent.
