# Gouldian Finch — Design System

## Brand Soul
A premium, vibrant fashion house named after the rainbow Gouldian Finch bird. Every visitor must be **awed** the second they land. Bold, editorial, kinetic, joyful — yet luxurious. Each section has its own color, layout and motion. No grids that repeat. No template feel. Custom, hand-crafted, world-class.

## Color Palette (from the logo — all colors used)
Dark navy is the canvas; the bird's rainbow feathers are the accents.

| Token | Hex | Use |
|-------|-----|-----|
| `--ink` | `#0E1530` | primary dark background (navy) |
| `--ink-2` | `#1A2238` | secondary dark / cards on dark |
| `--cream` | `#FBF7F0` | light background |
| `--finch-red` | `#FF3B6B` | hot pink-red (hero, sale) |
| `--finch-coral` | `#FF6A4D` | coral accent |
| `--finch-yellow` | `#FFC53D` | golden yellow (crest) |
| `--finch-lime` | `#5FD068` | lime/emerald green |
| `--finch-teal` | `#19C5C5` | teal/cyan (tail) |
| `--finch-blue` | `#3B6BFF` | royal blue |
| `--finch-violet` | `#8B5CF6` | violet/purple (wing) |
| `--finch-magenta` | `#C13BCB` | magenta |

### Per-section signature color
- Hero → multicolor rainbow on navy
- Women → magenta/violet
- Girls → coral/yellow
- Mens → blue/teal on navy
- Beach Wear → teal/cyan + cream (breezy)
- Offers/Sale → red/yellow high-energy
- Lucky Wheel → full rainbow segments
- New Arrivals → cream with rainbow chips

## Typography
- **Display:** `Clash Display` (headlines, huge, tight). Fallback: `Anton`, sans-serif.
- **Body:** `General Sans` / `Poppins`.
- **Arabic:** `IBM Plex Sans Arabic` + `Tajawal`.
- Hierarchy via scale & weight. Generous line-height for body, tight for display. Kinetic/animated headlines in hero.

## Layout principles
- Asymmetric, overlapping, grid-breaking.
- Big negative space then dense colorful blocks — intentional rhythm.
- Custom SVG dividers (waves, blobs, feather shapes) between sections.
- Each section = different layout skeleton (no repeated card grid look).

## Backgrounds & graphics
- Gradient meshes mimicking feather gradients.
- Noise/grain texture overlay on dark sections.
- Custom SVG blobs, organic shapes, sparkles, hand-drawn-style doodles (hearts, stars, squiggles) like the reference but more refined.
- Floating feather/bird motifs.

## Motion (Motion library — `motion/react`)
- Page load: staggered reveal per section.
- Scroll: reveal on view, parallax layers, sticky scroll moments.
- Product cards: 3D tilt on hover + image zoom + quick-add reveal.
- Buttons: magnetic + spring hover.
- Hero: kinetic typography (word-by-word), marquee strip.
- Lucky Wheel: realistic spin easing + confetti burst on win.
- Custom cursor glow optional.

## Components
- Navbar: transparent→solid on scroll, mega-menu, lang toggle (EN/AR), search, cart, wishlist.
- Floating WhatsApp button (01080801179) on all pages.
- Footer: rich, multi-column, newsletter, socials, payment badges (InstaPay, ValU).

## i18n / RTL
- EN default (LTR). Toggle to AR (RTL). `dir` flips on `<html>`. All layout mirror-safe. Persist choice in localStorage.

## Radius & shape
- Mix: pill buttons (full), soft cards (1.5rem), and some sharp editorial blocks (0). Intentional contrast.

## Anti-patterns to avoid
- Generic purple-on-white gradients, identical rounded card grids, Inter/Roboto, cookie-cutter hero. Everything bespoke.
