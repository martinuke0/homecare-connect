# HomeCare Connect

Practical marketplace connecting families with home care aides in US markets where demand significantly exceeds supply.

## The Opportunity

**Geographic focus:** Rural Midwest (Pennsylvania, Michigan, Ohio, Wisconsin) and aging Southern states (Texas, Florida, Georgia).

- Home health & personal care aides are one of the fastest-growing occupations.
- Rural areas see declining relative supply while demand rises with aging population.
- Many states (PA, TX, GA, etc.) face acute shortages — unfilled shifts, long waits, families filling gaps themselves.
- Median pay ~$16-23/hr; families willing to pay for reliability.

**Profit model:** 10-15% platform fee on bookings + optional premium listings for aides.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deployment (Vercel - 2 minutes)

1. Push this repo to GitHub (already done if you're reading this).
2. Import into Vercel.
3. Deploy. No env vars needed for MVP.

## Architecture (KISS + Clean)

- Next.js App Router + TypeScript + Tailwind
- Client components for interactivity
- Mock data in `/lib/data.ts` (swap for Supabase/Postgres in production)
- Simple booking flow with fee calculation
- Responsive, mobile-first

**Next production steps:**
- Auth (Clerk or Supabase Auth)
- Real database + background checks integration
- Stripe for payments
- SMS/email notifications (Twilio/Resend)
- Aide availability calendar

## Action Plan to Launch & Profit

### Week 1: Validate & Soft Launch
1. Pick one county (e.g., rural PA or MI) with high senior population.
2. Recruit 10-15 aides via Facebook groups, local senior centers, Craigslist. Offer free listing for first month.
3. Post in parent/senior caregiver Facebook groups and Nextdoor.
4. Goal: 5 paid bookings.

### Month 1: Local Dominance
- Partner with 1-2 Area Agencies on Aging or senior centers for referrals.
- Run simple Google/Facebook ads targeting "home care [county]".
- Collect testimonials.
- Target: $2-5k GMV, $300-750 platform revenue.

### Months 2-3: Expand
- Add 2 more nearby counties/states.
- Introduce aide verification badges.
- Add recurring booking option.
- Hire part-time local coordinator if volume justifies.

### Ongoing
- Focus on reliability and response time — that's the real shortage.
- Keep fees transparent.
- Expand to more shortage markets using same playbook.

**Real problem solved:** Families can't find trustworthy, available help. Aides want steady work without agency overhead. We connect them simply.

Built for speed and practicality. Deploy today, start matching tomorrow.
