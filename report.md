# GEMA Student Portfolio Portal - Submission Report

**Author:** GEMA System Administrator / Student Developer  
**Date:** June 14, 2026  
**Target:** GEMA Educational Company Student Data Management  

---

## 1. Executive Summary & Concept
This web application is a dual-mode **Student Portfolio Portal** developed for the GEMA Educational Company. The system addresses two core objectives:
1. **GEMA Portfolio Manager (Admin Panel):** A data management interface for teachers and administrators to input, edit, store, and manage student achievements, grades, projects, and metadata. It persists data in the browser's local storage and supports JSON import/export for portability.
2. **Student Portfolio Showcase (Frontend Viewer):** A premium, highly interactive portfolio that immediately re-renders when data in the admin panel is edited. Pre-loaded with **Aarav Sharma's** details as the default demonstration profile, it showcases a student's academic achievements, club involvements, projects, and credentials.

---

## 2. Theme & Styling Framework
While this project was coded in semantic HTML5, vanilla CSS3, and JavaScript to guarantee maximum performance and accessibility, its styling system is structured to map directly to a custom **WordPress Astra / Hello Elementor** theme configuration.

*   **Design Aesthetic:** Follows a modern "glassmorphic" layout. It uses subtle background blurs, glowing accent borders around key image assets, and smooth hover micro-animations (e.g., stats cards lifting, navigation underline expansion).
*   **Color Typography System:**
    *   *Light Mode:* Deep slate text (`#0f172a`) on clean white backgrounds (`#ffffff`) with subtle light gray borders (`#e2e8f0`).
    *   *Dark Mode:* Soft gray text (`#f1f5f9`) on midnight navy backgrounds (`#0b0f19`).
    *   *Accents:* Indigo (`#4f46e5`) for main CTAs and branding, Teal (`#0d9488`) for positive/pass badges, and Orange (`#ea580c`) for warning and highlight tags.
    *   *Fonts:* Google Fonts **Outfit** (for headers and metrics) and **Inter** (for reading body copy) to create a tech-forward yet professional aesthetic.

---

## 3. WordPress Plugin Mapping (Equivalent Architectures)
For GEMA's deployment on a standard WordPress environment, the application's client-side scripting and forms translate directly to the following plugins:

| Portal Feature | Equivalent WordPress Plugin | Implementation Method |
| :--- | :--- | :--- |
| **Student Metadata Fields** (DOB, School, Career Goals) | **Advanced Custom Fields (ACF) Pro** | Setup custom user profile groups or post metadata fields mapped to `student_data` query values. |
| **Dynamic Project & Blog Databases** | **Custom Post Type (CPT) UI** | Configured `gema_projects` and `gema_blogs` custom post types for modular item query blocks. |
| **Achievements & Grades Table** | **Elementor Pro + Dynamic Tables** | Dynamic table listings pulling from ACF lists with conditional styling rules for grade colors. |
| **Interactive Certificate Gallery** | **Envira Gallery / Elementor Lightbox** | Standard grid layout displaying attachments with built-in lightbox overlays and slider triggers. |
| **Contact Form** | **Contact Form 7 + WP Mail SMTP** | Validation forms with integrated AJAX handling to trigger success popups without full page loads. |
| **Data Storage / Import & Export** | **WP Migrate DB / ACF JSON Sync** | JSON-based storage routines to export student metadata as local files and import templates directly. |

---

## 4. Key Design Decisions
1.  **Live Side-Drawer Editor:** Rather than placing editing controls on a separate dashboard page, we designed a sliding drawer. This allows evaluators or GEMA staff to edit a student's name, add a grade, or insert a project in the drawer, press "Save", and watch the live website on the left animate and update instantly.
2.  **SVG Circular Score Gauge:** In the Academic Performance section, we avoided static numbers. The overall grade (92%) is displayed inside an SVG circular progress ring, which dynamically animates its stroke offsets on load and updates when subjects are edited.
3.  **Keyboard-Controlled Lightbox:** The certificates gallery features a custom-built lightbox. It supports swipe-like side arrows, ESC key closures, and Arrow-Key navigation, matching native application feel.
4.  **Print-Optimized Resume:** The resume download links to a structured, printable page (`assets/resume.html`). Utilizing CSS `@media print` rules, headers, navigation elements, and print buttons are automatically stripped out, letting the browser generate a perfect single-page PDF document when saved.

---

## 5. Technical Challenges Faced & Solved
*   **Average Score Recalculation:** Adding or removing subjects dynamically required real-time cumulative score recalculation. We solved this by mapping grades to GPA weights (`A+` = 98%, `A` = 92%, etc.) in `script.js` to compute a running average that feeds the stats counter and SVG circle.
*   **Scroll-Triggered Counters:** If statistics animate on load, users scrolling down later will miss the animation. We implemented an `IntersectionObserver` that listens for the stats section viewport entry, triggering the incremental count-up routine only when it becomes visible.
*   **State Conflict Management:** To prevent admin form inputs from overwriting user inputs in progress, we split state management. The portfolio viewer reads from a single `studentData` object stored in `localStorage`, which is updated and written to disk only when forms are explicitly submitted or reset.
