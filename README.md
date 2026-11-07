# Problemshub 🌲
Visit [https://problemshub.vercel.app](https://problemshub.vercel.app)

A modern glassmorphism-themed platform where people share real-world problems and builders discover genuine pain points to build solutions around.

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
- **Backend:** Next.js API Routes (serverless)
- **Database:** MongoDB Atlas (Free M0 tier)
- **Hosting:** Vercel (Free Hobby plan)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your MongoDB connection string:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/problemshub?retryWrites=true&w=majority
NEXT_PUBLIC_APP_URL=https://problemshub.vercel.app
```

### 3. Set up MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and a free M0 cluster
3. Create a database user with read/write access
4. Under Network Access → Add IP Address → Allow from anywhere (`0.0.0.0/0`)
5. Click **Connect** → **Connect your application** and copy the connection string
6. Paste it as `MONGODB_URI` in `.env.local`

### 4. Run locally

```bash
npm run dev
```



## Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel
```

Add `MONGODB_URI` and `NEXT_PUBLIC_APP_URL` in the Vercel dashboard under **Settings → Environment Variables**.

## Features

- ✅ No authentication required
- ✅ Instant problem publishing
- ✅ Glassmorphism Forest Dark theme
- ✅ Animated floating orbs background
- ✅ Masonry grid layout (responsive)
- ✅ Filter by category, search, sort
- ✅ Fingerprint-based voting (no duplicates)
- ✅ Comment system with voting
- ✅ Rate limiting (spam prevention)
- ✅ Honeypot field (bot prevention)
- ✅ Token-protected status updates
- ✅ Mobile responsive

## Project Structure

```
src/
├── app/                     # Next.js App Router pages + API routes
│   ├── api/                 # API routes
│   ├── problems/            # Browse + detail pages
│   ├── submit/              # Submit form + success page
│   └── edit/[token]/        # Status update page
├── components/
│   ├── layout/              # Navbar, Footer, Background
│   ├── ui/                  # StatusBadge, LoadingSpinner
│   ├── problem/             # ProblemCard, VoteButton, CommentSection, SubmitForm
│   └── filters/             # FilterBar
├── lib/
│   ├── db.ts                # MongoDB connection
│   ├── models/Problem.ts    # Mongoose schema
│   ├── constants.ts         # Categories, status config
│   └── utils/               # Rate limiter, validation, masking, timeAgo
└── types/index.ts           # TypeScript interfaces
```

---

## UI rebuild notes

The interface was rebuilt from scratch (layout, colour, type and components). Data models, API routes, voting, comments and the edit-token flow are unchanged.

- **Colours:** taxi yellow `#FFC800`, ink blue `#0E1B4D`, signal red `#E5322D`, leaf green `#1E9E5A`, cloud `#F3F5FB`. Tokens live in `tailwind.config.ts` and `src/app/globals.css`.
- **Fonts:** Bricolage Grotesque (display) and Instrument Sans (text), self-hosted through `@fontsource-variable/*`. No Google Fonts request.
- **Shell:** header and footer are in `src/app/layout.tsx`, so every page shares them.
- **Shared pieces:** `components/ui/Field.tsx` (form fields), `components/problem/useVote.ts` (voting), `components/support/SupportPage.tsx` (bug and suggestion layout).
