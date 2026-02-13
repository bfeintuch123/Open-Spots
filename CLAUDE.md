# Open Spots

"Resy for fitness classes" — a web app helping NYC fitness enthusiasts find and book available classes nearby.

## What This Project Does

Open Spots aggregates fitness class availability across NYC studios (Barry's, SoulCycle, Solidcore, etc.) and shows users only classes with real open spots — no waitlists, no noise. Users search by location, filter by class type/time/price, and book directly.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui components (manually added in `src/components/ui/`)
- **Database:** SQLite via Prisma ORM (v6)
- **Auth:** Not yet implemented (planned: Auth.js / NextAuth v5)
- **Deployment target:** Vercel

## Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
npm run db:seed      # Seed database with mock data
npm run db:studio    # Open Prisma Studio (database GUI)
npx prisma migrate dev --name <name>  # Create/apply migrations
npx prisma generate  # Regenerate Prisma client after schema changes
```

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    page.tsx              # Homepage (trending classes, popular studios)
    discover/page.tsx     # Main search/filter/browse feed (core feature)
    class/[id]/page.tsx   # Class detail page with Book Now
    studio/[slug]/page.tsx # Studio profile with upcoming classes
    (auth)/               # Login and signup pages
    favorites/            # Saved classes (requires auth, placeholder)
    profile/              # User settings (requires auth, placeholder)
  components/
    ui/                   # shadcn/ui base components (button, card, badge, etc.)
    layout/               # Header, MobileNav, ThemeProvider, ThemeToggle
    classes/              # ClassCard — the main reusable class listing component
    discovery/            # CategoryPills for class type filtering
    search/               # (planned) SearchBar, FilterBar, FilterSheet
  lib/
    prisma.ts             # Prisma client singleton
    utils.ts              # cn() helper for className merging
    constants.ts          # CLASS_TYPES, NYC_NEIGHBORHOODS, SORT_OPTIONS, etc.
prisma/
  schema.prisma           # Database schema (Studio, Instructor, FitnessClass, etc.)
  seed.ts                 # Seed script for mock NYC fitness data
  data/                   # Mock data: studios.ts, instructors.ts, classes.ts
```

## Data Models

- **Studio** — physical fitness studio with name, location (lat/lng), rating, amenities
- **Instructor** — belongs to a Studio, has name, bio, specialties, rating
- **FitnessClass** — the core entity: class name, type, time, price, spots left, instructor, studio
- **Favorite** — user-class join table (userId + classId, unique pair)
- **Booking** — tracks booking intent (userId + classId + status)

## Key Patterns

- **Server Components by default** — data fetching happens on the server via Prisma queries
- **Client Components** marked with `"use client"` only when needed (theme toggle, mobile nav, interactive filters)
- **Dark mode** via `next-themes` with class-based toggling (`.dark` class on `<html>`)
- **CSS variables** for theming defined in `globals.css` (light and dark variants)
- **Mock data** generates dates relative to "today" so classes always appear fresh
- **URL-driven state** — discover page filters are query params, making views shareable

## Current Status (MVP Phase 1)

Completed:
- Project setup, database schema, mock data (15 studios, 21 instructors, 44 classes)
- Homepage with hero, trending classes, popular studios, category pills
- Discover page with search, class type filters, sorting
- Class detail page with full info, instructor, studio, Book Now
- Studio profile page with upcoming classes and instructors
- Dark mode toggle
- Mobile bottom tab navigation
- Login/signup page UI (not functional yet)
- Favorites and profile placeholder pages

Not yet implemented:
- Authentication (Auth.js)
- Working favorites (heart button, saved classes)
- User profile management
- Real-time search with URL params via nuqs
- Advanced filters (price range, distance, time of day)
- Notification system
