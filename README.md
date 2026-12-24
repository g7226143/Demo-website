# Demo Website for Coaching Institute — Aarohan Institute

A minimalist porcelain-themed interactive 3D coaching institute demo built with **React (JavaScript / JSX)**, **Vite**, **Three.js / React Three Fiber / Drei**, **GSAP + ScrollTrigger**, **Lucide React**, and **Custom CSS**.

> **Browser Title:** `Demo Website for Coaching Institute`  
> **Editable Demo Brand:** `Aarohan Institute` (stored centrally in `src/data/siteData.js`)

---

## Key Features

- **Minimalist Porcelain Design System**: Light porcelain (`#F1F3F9`), cool mist (`#E9EDF7`), crisp white cards (`#FFFFFF`), ink typography (`#17181D`, `#626775`), hairline borders (`#DDE2EC`), and periwinkle/lavender accents (`#A9B8EC`, `#C7B9F2`).
- **3D Lavender & Periwinkle Satin Sculpture**: Custom procedural Three.js / React Three Fiber translucent satin ribbon geometry (`SculptureModel`), glossy pearl spheres, frosted accent capsule, and thin elliptical orbital rings (`SculptureScene`) with restrained mouse parallax, viewport-aware `frameloop` pausing, and SVG fallback (`SculptureFallback`) for `prefers-reduced-motion` / low-power devices.
- **Custom Pencil Cursor**: Desktop-only SVG drafting pencil (`CustomPencilCursor`) aligned accurately at the graphite tip with subtle hairline trail, clickable/writing/card states, and automatic fallback to native pointer on mobile and touch devices.
- **Structured Editorial Sections**:
  - Minimalist Navigation Bar & mobile drawer
  - Two-column Hero with masked GSAP entrance & 3D sculpture
  - **Programs** (`JEE Preparation`, `Foundation Program`, `NEET Preparation`) in an asymmetrical image-led layout with pencil spotlight & collapsible syllabus drawers
  - **Why Aarohan** editorial spread with classroom/library photography and 4 learning principles
  - **Results** with animated counters and horizontal `AchievementCard` carousel (explicitly marked demo placeholders)
  - **Faculty** staggered rectangular portrait showcase
  - **Student Stories** editorial testimonial carousel
  - **Admissions CTA**, validated **Enquiry Form** with demo/endpoint handling & WhatsApp prefill, and minimalist **Footer**

---

## Commands to Run

```bash
npm install
npm run dev
npm run build
npm run preview
```
