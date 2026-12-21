# Demo Website for Coaching Institute — Aarohan Institute

An editorial, 3D interactive coaching institute website demo built with **React (JavaScript / JSX)**, **Vite**, **Three.js / React Three Fiber / Drei**, **GSAP + ScrollTrigger**, **Lucide React**, and **Custom CSS**.

> **Browser Title:** `Demo Website for Coaching Institute`  
> **Editable Demo Brand:** `Aarohan Institute` (stored centrally in `src/data/siteData.js`)

---

## Key Features

- **3D Trophy & Academic Medals Hero**: Custom sculpted Three.js / React Three Fiber metallic gold championship cup (`TrophyModel`) and supporting gold & silver woven-ribbon medals (`MedalModel`) with procedural studio softbox lighting, soft contact shadows, multi-depth pointer parallax with inertia, viewport-aware `frameloop` pausing, and automatic fallback (`TrophyFallback`) for `prefers-reduced-motion` / low-power devices.
- **Signature Custom Pencil Cursor**: Desktop-only SVG drafting pencil (`CustomPencilCursor`) aligned accurately at the graphite tip with subtle ephemeral ink trailing, writing/clickable/card states, ink-underline hover reveals (`InkRevealText`), and automatic restoration of the native cursor on touch devices.
- **Editorial Academic Design System**: Alternates between deep Oxford navy (`#101B35`), twilight navy (`#172642`), and warm vellum/cream surfaces (`#F2EFE7`, `#EAE4D7`) paired with `Playfair Display` and `Inter`.
- **Structured Editorial Sections**:
  1. Minimalist responsive Navigation Bar with active-section tracking and mobile drawer
  2. Integrated Hero with editorial typographic weight contrast and 3D Trophy & Medals installation
  3. Warm Cream Academic Charter Strip (`I`–`IV`)
  4. Asymmetrical Courses Magazine Grid (`JEE Preparation`, `Foundation Program`, `NEET Preparation`) with 3D mouse tilt, pencil spotlight, clipped photography, and expandable syllabus drawers
  5. Warm Vellum Why Choose Us section with overlapping parallax photography and staggered manifesto ledger
  6. Results & Achievements with animated ScrollTrigger counters, cohort progression index chart, and horizontal `AchievementCard` topper carousel
  7. Teaching Methodology with scroll-scrubbed 4-stage timeline (`Concept Learning`, `Practice`, `Assessment`, `Improvement`) and interactive handwritten formula folio
  8. Staggered Warm Cream Faculty Portrait Gallery
  9. Photographic-backdrop Editorial Testimonials Carousel with keyboard & button navigation
  10. Call to Action with `MagneticButton` & WhatsApp integration
  11. Validated Enquiry Form on warm vellum / ivory paper with error states, demo confirmation, WhatsApp handoff, and configurable `formEndpoint`
  12. Architectural Colophon Footer

---

## Project Structure

```text
aarohan-institute-demo/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── images/
└── src/
    ├── animations/
    │   ├── gsapConfig.js
    │   └── scrollAnimations.js
    ├── components/
    │   ├── AchievementCard.jsx
    │   ├── CourseCard.css
    │   ├── CourseCard.jsx
    │   ├── CustomPencilCursor.jsx
    │   ├── EnquiryForm.css
    │   ├── EnquiryForm.jsx
    │   ├── FacultyCard.jsx
    │   ├── Footer.css
    │   ├── Footer.jsx
    │   ├── InkRevealText.jsx
    │   ├── MagneticButton.jsx
    │   ├── Navbar.css
    │   ├── Navbar.jsx
    │   ├── ResultCounter.jsx
    │   ├── SectionHeading.jsx
    │   ├── TestimonialCarousel.jsx
    │   └── TrophyFallback.jsx
    ├── data/
    │   └── siteData.js
    ├── hooks/
    │   ├── useIsMobile.js
    │   └── useReducedMotion.js
    ├── sections/
    │   ├── CallToAction.css / .jsx
    │   ├── Courses.css / .jsx
    │   ├── Faculty.css / .jsx
    │   ├── Hero.css / .jsx
    │   ├── Methodology.css / .jsx
    │   ├── Results.css / .jsx
    │   ├── Testimonials.css / .jsx
    │   ├── TrustStrip.css / .jsx
    │   └── WhyChooseUs.css / .jsx
    ├── styles/
    │   ├── global.css
    │   ├── responsive.css
    │   └── variables.css
    ├── three/
    │   ├── MedalModel.jsx
    │   ├── TrophyModel.jsx
    │   └── TrophyScene.jsx
    ├── App.jsx
    └── main.jsx
```

---

## Commands to Run

```bash
npm install
npm run dev
npm run build
npm run preview
```
