# Current Task: portfolio2023-main

🎯 Active Target: Step 4 — Live Page Feedback & Corrections Sweep

- [x] **Task 2.2: Stabilize Avatar Loading & Stack Alignment (Item 5)**
  * Inspect avatar image layers and `<picture>` elements in `HeroCard.jsx` / `HeroCard.module.css`.
  * Enforce strict `aspect-ratio` and absolute overlay centering (`inset: 0`) on image stack containers.
  * Prevent pre-styled or secondary avatar frames from rendering higher or out of alignment during initial load.

----[x] **Task 2.3 HeroCard Avatar Framing & Morph Sequence**

- Adjust `.avatarWrapper` and portrait image positioning on smaller screens so hair/headroom is not clipped.
  - Show the plain base portrait (`imgNoLight`) clearly on initial load before transitioning into the blue morph phases (`imgMinBlue` / `imgBlueLight`), and review any top-down/section transition behavior in `HeroCard.module.css`.
 [ ]2.4 review the process of delivery that is give the desired effect normal face to min blue to light blue in dark mode ask for the relevent files for this 

## 3. Navigation & Section Landing Alignment

- [ ] **Task 3.1: Calibrate Viewport Section Landing (Item 1)**
  * Evaluate anchor navigation targets (`#about`, `#skills`, `#projects`, `#contact`).
  * Apply `scroll-margin-top` to section containers or implement a viewport-aware smooth scroll helper.
  * Ensure clicked sections land comfortably in the middle of the viewport on desktop/ultrawide displays rather than clipping at the top.

---

## 4. Visual Polish, Destinations & Live Verification

- [ ] **Task 4.1: Redesign / Polish Boat Icon (Item 6)**
  * Review current boat graphic implementation (SVG / CSS asset).
  * Evaluate vector alternatives: minimal stroke SVG silhouette, subtle wave integration, or streamlined motion accent.
  * Preserve `0.95` physics dampening feel without visually cluttering smaller screen sizes.

- [ ] **Task 4.2: Audit Social Links & External Destinations (Item 7)**
  * Review active social icons across Hero and Footer sections.
  * Prune or hide placeholder links (e.g., unused Facebook links).
  * Direct active icons strictly to verified profile targets (GitHub, LinkedIn, Email / `#contact`).

- [ ] **Task 4.3: Cross-Viewport & Live Production Check**
  * Run cross-viewport check on mobile (`375px`), Chromebook, and ultrawide viewports.
  * Log any remaining visual, contrast, or alignment tweaks onto the live page corrections list.
  * Validate live Web3Forms contact submission on the deployed domain.

---
