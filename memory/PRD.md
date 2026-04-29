# F3 Media Inc. — Marketing Site PRD

## Original Problem Statement
Premium single-page website for F3 Media Inc., a startup positioning itself as the "Premium AI-Powered Media Ecosystem for News, Knowledge & Current Affairs". Style: Apple + Stripe + Bloomberg Intelligence, dark theme, editorial, investor-grade. React + Tailwind + Framer Motion. Single-page scrolling with anchored nav: Home | Why F3 | Platform | Solutions | Market | About | Insights | Contact.

## User Choices (resolved)
- Contact form: **mailto:** only (no backend persistence)
- Insights: static placeholder content (3 articles)
- Accent color: designer's choice → **orange-600 (#ea580c)** sparingly used
- Logo: clean wordmark `F3` with orange "3"
- Hero ecosystem visual: designer's choice → **animated SVG flywheel** (creators ↔ viewers ↔ advertisers around F3 AI core)

## Architecture
- Pure frontend marketing site (React 19 + Tailwind + Framer Motion + lucide-react)
- No backend integration required (mailto links handle contact)
- Fonts: Cabinet Grotesk (headings), Manrope (body), JetBrains Mono (mono accents)
- Design system per `/app/design_guidelines.json` — Swiss & High-Contrast archetype, dark theme

## File Structure
```
/app/frontend/src/
├── App.js                      # Routes all sections in single-page layout
├── App.css
├── index.css                   # Fonts, grid bg, marquee, glow animations
└── components/
    ├── Navigation.jsx          # Sticky nav + mobile menu, Logo export
    ├── EcosystemFlywheel.jsx   # Hero animated SVG
    └── sections/
        ├── Hero.jsx            # #home
        ├── WhyF3.jsx           # #why-f3
        ├── Platform.jsx        # #platform (architecture diagram)
        ├── Solutions.jsx       # #solutions (flywheel + 5-step flow)
        ├── Market.jsx          # #market (animated stat counters)
        ├── About.jsx           # #about
        ├── Insights.jsx        # #insights (3 article cards)
        ├── Contact.jsx         # #contact (3 mailto CTA cards)
        └── Footer.jsx          # Manifesto + columns
```

## Implemented (2026-04-29)
- 8 anchored sections matching brief
- Sticky nav with active-section underline (framer-motion layoutId)
- Mobile responsive (hamburger menu)
- Animated hero flywheel (SVG with rotating orbits + pulsing AI core)
- Why F3 cards (Creators / Viewers / Advertisers) with problem→solution mapping
- Platform architecture diagram (3 layers + AI Core substrate bar)
- Solutions: Create→Curate→Reward→Scale flywheel + 5-step ecosystem flow
- Market: 4 animated stat counters + 4 opportunity pillars
- About: B&W editorial image + facts strip
- Insights: 3 article cards with grayscale→color hover
- Contact: 3 mailto CTA cards (Creator / Brand / Investor) + direct email
- Footer: manifesto + 4 columns + nav links
- Subtle grid backgrounds, noise overlay, marquee ticker
- All interactive elements have data-testid

## Backlog
- P2: Optional CMS-backed insights articles
- P2: Newsletter subscription (requires backend)
- P2: Press kit download section
- P2: Multi-language support
