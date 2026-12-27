# Ankit Raj — Full Stack Developer | Flutter & Spring Boot

Personal developer portfolio redesigned as **The Digital Observatory**: an interactive zero-build ES-module experience combining a live Three.js armillary sphere, editorial typography, smooth scroll choreography, and structured data files for effortless updates.

## Positioning & Tech Stack

- **Role Focus**: Full Stack Developer (`Flutter & Spring Boot`)
- **Core Tracks**: Frontend & Mobile (`Flutter`, `Dart`, `HTML`, `CSS`, `JavaScript`) · Backend (`Java`, `Spring Boot`, `REST APIs`, `Firebase`, `Supabase`) · Database & Infrastructure (`PostgreSQL`, `MongoDB`, `Redis`, `SQLite`, `MySQL`, `Docker`, `Git / GitHub`)
- **Web Stack**: Zero-build HTML5, CSS3 design system, native ES Modules (GitHub Pages ready)
- **3D Scene**: `three@0.188.0` via native Import Map (armillary sphere, instanced degree ticks, GLSL starfield, orbital beacons, CSS fallback rings)
- **Motion**: `gsap@3.15.1` (`ScrollTrigger` + `SplitText`) synced with `lenis@1.3.32` smooth scrolling
- **Typography**: `Instrument Serif`, `Space Grotesk`, `JetBrains Mono`
- **Media**: Optimized WebP derivatives in `assets/optimized/` (88.8% smaller than source PNGs kept in `assets/images/`)

## Managing Future Content

Every section renders automatically from structured ES modules in `data/`:

| File | Controls |
| --- | --- |
| `data/profile.js` | Name, role positioning, hero headline/copy, portraits, About pillars/specs, navigation, optional `resumeUrl` |
| `data/projects.js` | Featured projects framed by engineering problem, architecture pillars, device covers, modal gallery, links |
| `data/gallery.js` | Categorized mobile screen archive with responsive **Load More / Show Less** (lazy DOM mounting) |
| `data/skills.js` | Full Stack `coreTracks`, skill domains, group filters, and unique technology counters |
| `data/experience.js` | Professional experience timeline (supports internships, full-time, freelance, open source, research) |
| `data/certifications.js` | Certifications & achievements (auto-switches from feature plate to grid at 2+ entries) |
| `data/education.js` | Degree summary and semester-by-semester progression (becomes scrollable at 4+ terms) |
| `data/contact.js` | Contact channels (copyable email, GitHub, LinkedIn, LeetCode) |

## Local Preview

Because the site uses ES modules, serve it over HTTP rather than `file://`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
