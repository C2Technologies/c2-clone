# C2 Technologies Group — page brief

**Source:** https://c2group.co.za/  
**Local route:** `/` (replaces template homepage)  
**Site slug:** `c2group`

## Stack observed
- WordPress + Hello Elementor child theme (`c2-coded`)
- Font: Plus Jakarta Sans 500/600/700/800
- Accent: `#009FE3`; stat cyan `#4FC3F2`; dark text `#0B0D10` / `#15171A`
- Max content width ~1160–1280px; hero wrap 98% with 40px radius

## Section order
1. Hero (keyboard bg + overlay) with fixed→pill header, Ask Caiden, mobile menu
2. 3D spinning C2 mark stage
3. Companies intro + logo marquee
4. Intro paragraph
5. What we do (3 cards)
6. Key facts (8 chips / tab panels)
7. All companies grid with category filters
8. About carousel (3 messages)
9. Locations (SA/AU + Joburg/Cape Town)
10. Footer

## Interactions
- Header gains `.solid` after leaving hero
- Key facts chips swap panel copy
- Company filters: All / Mobility / Technology / Retail & Services
- Locations: country tabs + SA city tabs + map pins
- About carousel auto-advances
- Side rail: Partner form, LinkedIn, newsletter, brochure download
- Ask Caiden opens chat panel (iframe on source)

## Out of scope (linked to source)
- `/our-team/`, `/submit-your-cv/`, `/contact-us/`, legal PDFs/pages
- Cookie consent banner (not cloned)
- Live form/recaptcha submission (UI only / local success state)

## Assets
- `public/sites/c2group/images/*` — hero, logos, mark, globe, avatar
- `public/sites/c2group/logos/*` — 30 company logos
