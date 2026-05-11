# SoundScout — Spec

## 1. Concept & Vision

SoundScout is a trending audio discovery tool for TikTok and YouTube Shorts creators. It surfaces trending sounds 24–72 hours before they go mainstream, shows which videos used them and how well they performed, and lets creators download audio for editing — so they can ride the wave before it's oversaturated.

The vibe: audio-studio, modern, energetic. Like a producer's dashboard meets a viral growth tool.

## 2. Design Language

**Aesthetic:** Dark audio-studio UI — like a DAW crossed with a social analytics dashboard.

**Colors:**
- Background: `#0a0a0a`
- Surface: `#141414`
- Border: `#1f1f1f`
- Primary: `#a855f7` (purple — music/audio)
- Secondary: `#f97316` (orange — trending/velocity)
- Success: `#22c55e`
- Text: `#ffffff`
- Muted: `#666666`

**Typography:** Inter (Google Fonts)

**Spatial system:** Generous padding, card-based sections, subtle borders separating areas.

**Motion:** Subtle hover lifts on cards, gradient glows on primary CTAs. Sound waveform animations in mock previews.

**Icons:** Lucide React — consistent stroke-based icons.

## 3. Layout & Structure

- **NavBar:** Logo left, nav links center, Login + CTA right. Sticky. Dark with subtle bottom border.
- **Hero:** Full-width, centered, large headline + subtext + dual CTA. Animated waveform accent.
- **Sound Preview:** Horizontal scroll or grid of sound cards with waveform, use count, trending velocity badge.
- **Features:** 3×2 grid of feature cards with icon, title, description.
- **How It Works:** 4-step horizontal flow with step numbers and connector lines.
- **Stats Bar:** 3–4 metrics in a horizontal strip (e.g., "50K+ Creators", "100K+ Sounds Tracked", "10M+ Downloads").
- **Testimonials:** 3 cards with avatar, name, quote, follower count.
- **Pricing:** 3-column cards (Free / Starter $12 / Growth $29).
- **CTA:** Full-width gradient banner.
- **Footer:** 4-column links + copyright.

## 4. Features & Interactions

**Mock Sound Preview Cards:**
- Show sound name, waveform graphic (CSS/SVG bars), use count, trending velocity score (🔥 or %), video thumbnail grid (3 small thumbnails).
- Hover: subtle lift + purple glow border.
- Click: mock download triggered (show toast/alert).

**Pricing Cards:**
- Hover: scale up slightly + border glow.
- "Discover Free" on Hero → Free plan highlight.
- "Get Started" on paid plans → mock CTA (alert for now).

**Nav:**
- Sticky with blur backdrop.
- Mobile: hamburger collapse (keep it simple for landing page).

## 5. Component Inventory

- **Navbar:** Logo, nav links, auth buttons. States: default, scrolled (slight bg change).
- **HeroSection:** Headline, subtext, two CTA buttons.
- **SoundCard:** Waveform, title, use count, velocity badge, thumbnails. States: default, hover.
- **FeatureCard:** Icon, title, description. States: default, hover.
- **StepCard:** Number badge, title, description. Connected by line.
- **StatItem:** Big number + label.
- **TestimonialCard:** Avatar, name, handle, quote.
- **PricingCard:** Plan name, price, feature list, CTA. States: default, featured (highlighted border).
- **CTABanner:** Gradient background, headline, button.
- **Footer:** Multi-column link groups.

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (syntax: `@import "tailwindcss";` + `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via `next/font/google`
- **No backend** — purely static marketing landing page (mock data for sound previews)
- **Deploy:** Vercel via CLI with token

## 7. Pricing

| Plan | Price | Features |
|------|-------|----------|
| Free | $0 | Browse sounds, 1 download/mo |
| Starter | $12/mo | 10 downloads/mo, sound alerts |
| Growth | $29/mo | Unlimited downloads, early access, API access |