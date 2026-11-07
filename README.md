<div align="center">

# ProblemsHub

**Got a problem? Let a builder fix it.**

A public list of real problems, voted on by the people who face them, for builders who want to make something people need.

[**Live site**](https://problemshub.vercel.app) · [Report a bug](https://problemshub.vercel.app/report-issue) · [Suggest a change](https://problemshub.vercel.app/request-changes)

![Next.js](https://img.shields.io/badge/Next.js-14-0E1B4D?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-0E1B4D?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-0E1B4D?logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-0E1B4D?logo=mongodb&logoColor=white)

<img src="docs/screenshots/home-desktop.png" alt="ProblemsHub home page with the hero headline and a complaint slip showing the most-voted problem" width="860">

</div>

---

## What it is

Anyone can post a problem they run into, with no account and no sign-up. People who feel the same say **"me too"**. The most-felt problems rise to the top, so builders can see what is worth making.

The owner of a post gets a private edit link to mark it **Being built**, **Solved** or **Closed**.

## Screenshots

> Screenshots use sample data.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/problems-desktop.png" alt="All problems page with a filter sidebar and a list of problems"><br><sub><b>All problems.</b> Filter sidebar and a list sorted by newest, most me-toos or most discussed.</sub></td>
    <td width="50%"><img src="docs/screenshots/problem-detail-desktop.png" alt="A problem page with a sticky voting panel"><br><sub><b>Problem page.</b> The full write-up, a sticky "Me too" panel and the poster's contact.</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/home-mobile.png" alt="Mobile home page" width="240"><br><sub>Home</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/problems-mobile.png" alt="Mobile problems list" width="240"><br><sub>Problems</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/filters-mobile.png" alt="Mobile filter sheet" width="240"><br><sub>Filters</sub></td>
  </tr>
</table>

## Features

- **Post in seconds.** No sign-up. A problem goes live the moment it is submitted.
- **"Me too" voting.** One vote per person per problem, tracked with a browser fingerprint and local storage.
- **Threaded comments.** Replies, comment upvotes and "load older comments".
- **Browse and filter.** Search, category, status and sort, with "show more" paging.
- **Most felt right now.** A live complaint slip in the hero and a swipeable Top 10 rail on the home page.
- **Private edit link.** Only the poster can change a problem's status.
- **Spam protection.** Per-IP rate limits and a hidden honeypot field on the submit form.
- **Bug reports and suggestions.** Two forms, plus an admin page to review them.
- **Support page.** A UPI page with a QR code and ready-made amounts in ₹.
- **Installable.** Works as a PWA through `next-pwa`.
- **Accessible by default.** Skip link, visible focus states, labelled form fields and reduced-motion support.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3, self-hosted fonts via Fontsource |
| Forms | react-hook-form with Zod validation |
| Database | MongoDB with Mongoose |
| Voting identity | FingerprintJS (open source) |
| Icons and QR | lucide-react, qrcode |
| PWA | next-pwa |
| Hosting | Vercel (works on the free Hobby plan) |

## Getting started

### Prerequisites

- Node.js 18.17 or newer
- A MongoDB database. The free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) M0 tier is enough.

### 1. Install

```bash
git clone https://github.com/AshokPatel-10/ProblemsHub-Redesign.git
cd ProblemsHub-Redesign
npm install
```

### 2. Set up MongoDB Atlas

1. Create a free account and an M0 cluster.
2. Create a database user with read and write access.
3. Under **Network Access**, add the IP addresses that may connect. For Vercel, allow `0.0.0.0/0`.
4. Click **Connect**, then **Connect your application**, and copy the connection string.

### 3. Configure the environment

```bash
cp .env.local.example .env.local
```

Then edit `.env.local`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string. The app throws on start without it. |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public site URL, used for metadata. Falls back to `https://problemshub.vercel.app`. |
| `NEXT_PUBLIC_ADMIN_PASS` | For `/admin` | Password for the admin page. Read the security note below. |

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server. The PWA is disabled in dev. |
| `npm run build` | Create a production build and generate the service worker. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run `next lint`. ESLint is not configured in this repo yet. |

## Deploy to Vercel

1. Push the repo to GitHub and import it in [Vercel](https://vercel.com/new).
2. Add `MONGODB_URI`, `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_ADMIN_PASS` under **Settings, Environment Variables**.
3. Deploy.

## How it works

**Posting.** The submit form validates on the client and again on the server. The title must be 10 to 100 characters, the description at least 20, and the optional fix idea at most 500. The server returns a private `editToken`, and the success page shows it once as an edit link.

**Voting.** A visitor gets one "me too" per problem. The browser fingerprint is sent with the vote, and the server rejects repeats. A `voted_<id>` key in local storage keeps the button state across visits.

**Status.** The edit link allows these moves only:

| From | Can become |
| --- | --- |
| Open | Being built, Solved, Closed |
| Being built | Solved, Closed |
| Solved | Closed |
| Closed | none |

**Rate limits.** Limits are per hashed IP address, per hour.

| Action | Limit |
| --- | --- |
| Submit a problem | 3 |
| Add a comment | 5 |
| Vote | 50 |

## Pages

| Route | Page |
| --- | --- |
| `/` | Home with the hero slip, Top 10, how it works and categories |
| `/problems` | Browse with search, filters and sort. Accepts `?category=`, `?status=` and `?sort=` |
| `/problems/[id]` | Problem page with voting and comments |
| `/submit` | Post a problem |
| `/submit/success` | Shows the private edit link |
| `/edit/[token]` | Update a problem's status |
| `/purpose` | Why we built this |
| `/buyusavadapav` | Support page with UPI and QR |
| `/report-issue`, `/request-changes` | Bug and suggestion forms |
| `/admin` | Review bug reports and suggestions |

## API

All responses are JSON in the shape `{ success, data }` or `{ success: false, error }`.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/problems` | List problems. Query: `page`, `limit`, `sort`, `category`, `status`, `search` |
| `POST` | `/api/problems` | Create a problem |
| `GET` | `/api/problems/[id]` | Get one problem |
| `POST` | `/api/problems/[id]/vote` | Add a "me too" |
| `GET` `POST` | `/api/problems/[id]/comments` | List or add comments |
| `POST` | `/api/problems/[id]/comments/[commentId]/vote` | Upvote a comment |
| `PATCH` | `/api/problems/[id]/status` | Change status with an edit token |
| `GET` | `/api/edit/[token]` | Load a problem by edit token |
| `GET` | `/api/search?q=` | Full-text search |
| `GET` | `/api/stats` | Totals and per-category counts |
| `POST` `GET` `PATCH` `DELETE` | `/api/support/submissions` | Bug reports and suggestions |

## Project structure

```
src/
├── app/                        # Pages and API routes (App Router)
│   ├── api/                    # Route handlers
│   ├── problems/               # Browse and detail pages
│   ├── submit/                 # Submit form and success page
│   ├── edit/[token]/           # Status update page
│   ├── purpose/  buyusavadapav/  report-issue/  request-changes/  admin/
│   ├── layout.tsx              # Header, footer and fonts shared by every page
│   └── globals.css             # Design tokens and component classes
├── components/
│   ├── brand/                  # Logo
│   ├── layout/                 # Header, Footer
│   ├── home/                   # HeroSlip, TopRail
│   ├── filters/                # ProblemsBrowser, FilterPanel
│   ├── problem/                # ProblemRow, VoteButton, useVote, CommentSection, SubmitForm
│   ├── support/                # Shared layout for bug and suggestion pages
│   └── ui/                     # Field, StatusBadge, LoadingSpinner, ShareButton, InstallPrompt
├── lib/
│   ├── db.ts                   # MongoDB connection
│   ├── models/                 # Mongoose schemas
│   ├── services/               # Server-side data access for pages
│   ├── utils/                  # Validation, rate limiter, time helpers
│   └── constants.ts            # Categories, status labels, sort options, rate limits
└── types/index.ts
docs/screenshots/               # Images used in this README
public/                         # Icons, manifest and generated service worker
```

## Design system

The UI is a light, bold campaign-site style: flat colour fields, hard ink borders and offset "stamp" shadows. Colours and fonts are defined in `tailwind.config.ts` and `src/app/globals.css`.

| Token | Hex | Use |
| --- | --- | --- |
| Taxi | `#FFC800` | Hero, primary buttons, highlights |
| Ink | `#0E1B4D` | Text, borders, footer |
| Signal | `#E5322D` | Errors and the Open status |
| Leaf | `#1E9E5A` | Solved status and success |
| Cloud | `#F3F5FB` | Secondary surfaces |

Fonts are **Bricolage Grotesque** for headlines and **Instrument Sans** for text. Both are installed from npm, so there is no request to Google Fonts.

Reusable classes live in `globals.css`: `.btn` with `.btn-ink`, `.btn-taxi` and `.btn-line`, plus `.field`, `.chip` and `.u-link`.

## Known limitations

- **The admin page is not secure.** `NEXT_PUBLIC_ADMIN_PASS` is bundled into client JavaScript, the login check runs in the browser, and the `/api/support/submissions` endpoints do not check a password on the server. Do not rely on it to protect anything sensitive. A proper fix is a server-only secret checked inside those route handlers.
- **Contact details are public.** The email, phone number or Instagram handle on a post is shown to everyone. The submit form says so.
- **Anonymous voting can be gamed.** A browser fingerprint plus per-IP limits discourage repeat votes but cannot stop a determined person.
- **No license file yet.** Add one before accepting outside contributions.

## Contributing

1. Fork the repo and create a branch.
2. Run `npm run dev` and make your change.
3. Check types with `npx tsc --noEmit` and confirm `npm run build` passes.
4. Open a pull request that says what changed and why.

## Credits

Originally created as [AshokPatel-10/ProblemsHub-Redesign](https://github.com/AshokPatel-10/ProblemsHub-Redesign). The interface was later rebuilt from scratch. Its layout was inspired by campaign sites such as Razorpay's Fix My Itch. No assets or branding from that site are used.
