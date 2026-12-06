# BASHIR Portfolio — UI & Implementation Reference

**Design status:** Locked reference system — final approved page references
**Theme:** Soft Blood Moon
**Purpose:** Source-of-truth guidance for Codex implementation.
**Important:** PNG/WebP files are visual references for layout, composition, typography, colour, and illustration only. Their generated text, titles, timelines, metrics, and claims are not factual sources. Use the verified content rules below.

## 1. Product concept

**“Two ways to explore. One story.”**

One personal identity with two experiences:
- **Professional Portfolio:** recruiter-friendly, artistic, readable, and directly navigable.
- **Adventure:** a Game Boy-inspired playable experience that makes exploring projects more memorable.

The visitor must never be forced to play the game to evaluate Bashir's experience. The professional route must expose all important career evidence directly.

## 2. Routes and page templates

| # | Route | Page | Reference |
|---|---|---|---|
| 1 | `/` | Home / Experience Selection | `01-home-experience-selection.webp` (layout) + `00-home-cherry-blossom-variant.png` (tree treatment only) |
| 2 | `/portfolio` | Professional Portfolio Overview | `02-portfolio-overview.webp` |
| 3 | `/portfolio/about` | About Me + Journey + Education | `03-about-me.webp` |
| 4 | `/portfolio/projects` | All Projects / Work Index | `04-projects-index.png` |
| 5 | `/portfolio/projects/nextech` | Nextech Case Study | `05-project-case-study-nextech-template.webp` |
| 6 | `/portfolio/projects/folio` | Folio Case Study | Same case-study template |
| 7 | `/portfolio/projects/pyroparallel` | PyroParallel Case Study | Same case-study template |
| 8 | `/portfolio/projects/cattle-monitoring` | Cattle Monitoring Case Study | Same case-study template |
| 9 | `/portfolio/contact` | Contact | `07-contact-page.png` |
| 10 | `/adventure` | Adventure / Game Hub | `08-adventure-mode.webp` |
| 11 | `*` | 404 / Not Found | `09-not-found-404.png` |

### Scope rules
- There are **7 unique website page templates**: Entry, Portfolio Overview, About, Projects Index, Case Study, Contact, Adventure; plus a lightweight 404.
- The four project details reuse one case-study template. Do not design four unrelated layouts.
- Experience and education live inside the About page and a concise overview on the Portfolio page. Do not add a separate Experience route in the MVP.
- Game title screen, overworld, location popups, and settings are states inside `/adventure`, not separate website routes.
- The navigation labels remain: **Home, About, Work, Play, Contact**.

## 3. Locked visual system

### Palette
Use CSS variables and centralize them. The values below are starting tokens sampled/derived from the approved Soft Blood Moon direction; fine-tune only for contrast/accessibility, not to change the visual identity.

```css
:root {
  --color-primary: #800F32;       /* deep wine: primary buttons/active states */
  --color-primary-soft: #9D4D6C;  /* dusty burgundy */
  --color-secondary: #E7C7D9;     /* pale rose */
  --color-accent: #FFC7D6;        /* soft pink highlight */
  --color-background: #F9F4EC;    /* warm parchment */
  --color-surface: #FFF9F4;       /* card surface */
  --color-text: #2D1B24;          /* warm near-black */
  --color-muted: #6B4852;         /* muted plum */
  --color-border: #E5D3C8;        /* parchment border */
}
```

### Typography
- Headings: high-contrast editorial serif (Playfair Display or a close web-safe fallback).
- Body/UI: clean sans-serif (Inter or a close fallback).
- Pixel/game UI: readable pixel font for labels only; body copy in the game remains legible.
- Preserve the large serif headline hierarchy and generous whitespace from the reference.

### Recurring visual motifs
- Warm cream paper texture; do not use a generic dark dashboard theme.
- Deep burgundy / dusty rose controls and highlights.
- Red/blood moon, ink-style mountain range, small birds, backpacked traveler.
- Use the approved cherry-blossom tree treatment beside the seated backpacked character; keep its silhouette, position, and composition consistent across pages.
- Pixel-art interpretation of the same landscape and traveler in Adventure mode.
- Consistent logo lockup: handwritten-style “B.” + “Md. Bashir Al Lazim” + “SOFTWARE DEVELOPER”.
- Shared header, active nav treatment, pill/rounded buttons, card borders, footer and social links.

### Reference-image consistency
- `01-home-experience-selection.webp` is the authoritative layout/composition reference for the landing page.
- `00-home-cherry-blossom-variant.png` is only the approved cherry-blossom treatment reference. Do not use it to override the original landing-page layout, typography, copy, or spacing.
- `07-contact-page.png` is the final user-selected Contact page reference and replaces the previous Contact mockup. Preserve its composition and visual treatment, but ignore placeholder contact details inside the image; use only the verified details in this specification. Do not display the mockup's placeholder email, shortened LinkedIn/GitHub URLs, Dribbble link, or location.
- Some other page screenshots still show the old dark-leaved tree. In implementation, use the same cherry-blossom tree treatment consistently in the recurring upper-right landscape while preserving each page's original composition.
- `09-not-found-404.png` is the final user-selected 404 page reference and replaces the previous 404 mockup. Preserve its composition, typography, mountain/moon artwork, cherry-blossom trees, portal illustration, and button placement.

### Do not change
- Do not invent a new theme per page.
- Do not alternate randomly between dark UI and parchment UI.
- Do not replace the design with a generic bento grid, terminal dashboard, or stock developer template.
- Do not change the approved landing-page composition.
- Do not add unnecessary 3D effects or large animation libraries.

## 4. Page specifications

### 01 — Home / Experience Selection (`/`)
- Header: B. logo/name on left; Home, About, Work, Play, Contact on right.
- Centered identity line: Software Developer · Applied AI · Systems & Infrastructure.
- Main headline: “Two ways to explore. One story.”
- Short explanation that the visitor can choose a professional portfolio or a playful adventure.
- Two large side-by-side cards:
  - Portfolio: brief description + small portfolio preview + “Explore Portfolio”.
  - Adventure: pixel-art landscape + “Start Adventure”.
- Footer: GitHub, LinkedIn, Contact.
- Keep the approved screenshot composition unchanged.

### 02 — Professional Portfolio Overview (`/portfolio`)
- Hero headline: “Building useful systems with code, AI, and infrastructure.”
- Short, accurate positioning statement.
- Selected work preview: Nextech, Folio, PyroParallel, Cattle Monitoring.
- Small experience/education/skills summary.
- Strong links to full project index, About, Contact and Adventure.
- Recruiter must understand the profile in the first screen without interacting with Adventure.

### 03 — About (`/portfolio/about`)
- Headline: “The person behind the systems.”
- Concise first-person introduction.
- Optional principles: Curiosity, Systems Thinking, Security Mindset, Builder Energy are unconfirmed draft labels. Do not present them as established personal traits unless Bashir explicitly approves them. Prefer evidence-backed descriptions of interests and demonstrated work for the MVP.
- Journey timeline: software development, applied AI exploration, Linux/live-server learning, systems/infrastructure.
- Education and independent internship details.
- Long-term goal: exploring an autonomous deployment/testing agent.
- Use the backpacked character and landscape as supporting artwork, not as the main content.

### 04 — Projects Index (`/portfolio/projects`)
- Heading: “Selected work.”
- Short intro: projects built, explored, and learned from.
- Filters: All, Full-stack, AI/ML, Systems (filters may be static in MVP if all projects fit).
- Four project cards with accurate ownership labels:
  - Nextech — Independently designed and coded.
  - Folio — Independently designed and coded.
  - PyroParallel — Original concept/design; AI-assisted implementation.
  - Cattle Monitoring — University team project; AI-assisted implementation.
- Each card links to its case study.
- Do not invent usage numbers, user counts, satisfaction percentages, or timelines.

### 05 — Project Case Study template
Use one template for all four project routes:
1. Breadcrumbs and project title.
2. One-sentence project description.
3. Main project visual/screenshot.
4. Project overview: type, role/contribution, status, relevant stack.
5. Problem / motivation.
6. Approach / implementation.
7. Architecture or workflow diagram where supported by actual project evidence.
8. Technical validation / learnings, using only verified results; do not imply real users or customer outcomes.
9. Links to GitHub and live demo when available.
10. Other projects navigation.

**Critical accuracy rule:** The generated Nextech mockup contains illustrative values such as user counts, product counts, and satisfaction percentages. They are NOT verified facts and must NOT appear in the real website. Use no invented metrics.

### Project content accuracy and user/traction disclosure
**There are currently no real users/customers using Bashir's applications or projects.** Treat all projects as personal, academic, prototype, or demonstration work as appropriate. Do not imply adoption, production usage, customer validation, or business impact.

- Never display user counts, active users, customer counts, product/listing counts, satisfaction scores, testimonials, reviews, engagement, growth, revenue, retention, customer feedback, or other traction/business metrics unless Bashir later supplies verifiable evidence.
- In the Nextech case-study reference, the displayed figures `1.8K+ Total Users`, `320+ Products Listed`, and `94% User Satisfaction` are invented visual placeholders and must never be reproduced. The claims about higher engagement, growing catalog, and positive feedback must also be omitted.
- Replace any “Outcome at a Glance” or user-impact section with **“Implementation at a Glance”**, **“What I Built”**, or **“Technical Highlights”**. Focus on implemented features, architecture, engineering decisions, tests, experiments, limitations, and learnings.
- A publicly reachable demo URL is a **live demo**, not evidence of real users or production adoption. Do not call it a customer-used production product.
- Only show technical measurements when they are present in the relevant repository/artifact and their test context is explained. For Cattle Monitoring, any MAE/RMSE/occupancy figures must be clearly labelled as validation-experiment metrics (including the 545-frame validation context where relevant), not user or business outcomes. For PyroParallel, use benchmark numbers only when they can be reproduced or verified from the repository. Do not invent metrics for Nextech or Folio.
- Do not invent project durations, launch dates, team sizes, individual contributions, or customer stories. If a detail is unknown, omit it or mark it for later confirmation.

### Project content accuracy
- **Nextech:** Bashir independently designed and coded it end-to-end. Full-stack product discovery platform; React, Express/Node, MongoDB, Firebase Authentication, JWT. Links:
  - https://github.com/bashir-al-lazim/nextech-client
  - https://github.com/bashir-al-lazim/nextech-server
  - https://nextech-product-hunt.web.app/
- **Folio:** Bashir independently designed and coded it end-to-end. Assignment management platform with role-aware workflows, PDF preview, notifications and feedback. Link:
  - https://github.com/bashir-al-lazim/Folio
- **PyroParallel:** Bashir owns the concept, product/feature design and experiment structure; implementation was AI-assisted. Python, FastAPI, NumPy, multiprocessing; serial/parallel wildfire simulation and benchmarking. Link:
  - https://github.com/bashir-al-lazim/PyroParallel
- **Cattle Monitoring:** University team project with AI-assisted implementation. YOLOv8s detection and instance segmentation, cattle count/occupancy/density monitoring, event detection and Streamlit interface. Do not claim solo implementation or specify Bashir's individual tasks until he confirms them. Public repository:
  - https://github.com/Hasinish/cattle-monitoring-yolov8
  - Present as a team project. Do not claim solo ownership.

### 06 — Contact (`/portfolio/contact`)
- Follow `assets/07-contact-page.png` as the final authoritative Contact layout.
- Same header and footer.
- Editorial headline: “Let's build something meaningful.”
- Brief invitation for opportunities, collaboration and interesting engineering problems.
- Clear contact cards/links (use these verified details, not any placeholders visible in the reference image):
  - md.bashirallazim@gmail.com
  - https://linkedin.com/in/md-bashir-al-lazim
  - https://github.com/bashir-al-lazim
- A simple `mailto:` action is sufficient for MVP. Do not build a nonfunctional form or backend just for appearance.
- Do not show “Location” unless Bashir explicitly wants it public; do not infer or expose a precise address.
- Do not add Dribbble or any other social profile unless Bashir supplies and approves the URL.

### 07 — Adventure (`/adventure`)
- Game Boy-inspired page using the same Soft Blood Moon identity translated into pixel art.
- Title / start / settings states. Show “Continue” only if game progress is actually persisted; otherwise omit or disable it.
- One compact, genuinely playable hub level.
- Character movement, collision, keyboard controls (WASD/arrows), interaction key (E/Enter), and touch controls.
- Four interactive locations:
  - Software Station: Nextech + Folio.
  - AI Research Lab: Cattle Monitoring.
  - Simulation Zone: PyroParallel.
  - Infrastructure Trail: internship and systems learning.
- Interactions open readable overlays using the same project content as Professional mode.
- No multiplayer, multiple levels, complex inventory, boss fights or fake achievements in MVP.

### 08 — 404
- Follow `assets/09-not-found-404.png` as the final authoritative 404 layout.
- Reuse parchment, burgundy, mountains and cherry-blossom motifs.
- Clear “Page Not Found” message.
- Buttons: Back to Home and Explore Portfolio.

## 5. Shared components
- Header / brand lockup / active navigation.
- Footer / social links.
- Primary, secondary and outline buttons.
- Project card.
- Case-study metadata row.
- Tags / category pills.
- Timeline item.
- Section heading with hand-drawn underline accent.
- Illustration frame.
- Mode switch: Portfolio ↔ Adventure.
- Game interaction panel / modal.

## 6. Responsive and accessibility requirements
- Desktop reference is the visual baseline; create a deliberate mobile composition rather than shrinking the desktop image.
- Keyboard navigation and visible focus states.
- Reduced-motion support.
- Good text contrast on parchment and burgundy surfaces.
- Adventure touch controls on mobile.
- Sound off by default.
- Professional route must remain usable if game code fails to load.
- Lazy-load game code and game assets only on `/adventure`.

## 7. Implementation boundaries
- One repository and one shared typed content source.
- Separate professional and game UI modules.
- No backend, login, database, CMS, multiplayer, or deployment automation in MVP.
- Do not copy Matteo Santoro's code, sprites, art, music, branding, or exact level design.
- Use the screenshots as visual references, not as literal background images for the live site.
- Keep the original source reference images in `design-reference/assets/`.
- Any factual copy or metrics must be verified against the resume, project repositories, or user confirmation.
- Do not change the visual direction without explicit approval.

## 8. Audit decisions / known content gaps
- **No real users:** confirmed by Bashir. All user/customer/traction metrics and testimonials are prohibited unless new evidence is provided.
- **Cattle Monitoring individual contribution:** not yet specified. Keep team-project attribution; do not invent his exact work.
- **Internship title and dates:** do not use “Academic Intern” or “Software Developer”; use the neutral independent-internship wording until the user confirms corrected formal details.
- **About-page principles:** draft only, not approved personality claims.
- **Education wording:** use “B.Sc. in Computer Science and Engineering”, not “Software Engineering”.
- **Generated mockup copy:** do not copy generated project descriptions, timelines, metrics, titles, or claims without checking the factual content section.

## 9. MVP completion criteria
- All routes load directly.
- Professional experience is complete and recruiter-friendly.
- Four projects have accurate ownership labels and working evidence links.
- Adventure is playable and its four stations open correct content.
- Shared content remains consistent across both modes.
- Mobile, keyboard, reduced-motion and error states are checked.
- Production build succeeds with no broken assets or console errors.
