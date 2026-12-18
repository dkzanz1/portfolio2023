# Project History & Engineering Archive: `portfolio2023-main`

**Baseline:** Vercel live (`Zogg World`), `main` synced with `origin/main` | Vite build `~8.89s–9.33s` (0 errors/warnings) | ACE Protocol, CSS Modules (`camelCase`), fluid `clamp()` scaling


## 1. Completed Milestones & Tasks

### Deployment & Contact

* **Vercel Production:** Deployed to
**Zogg World**

pinned `vite-imagetools@9` to fix `ERESOLVE` conflicts with `vite@6.4.2`; added `vercel.json` SPA rewrite fallback.

* **Web3Forms Integration:
** Added `.env` (gitignored) and Vercel `VITE_WEB3FORMS_ACCESS_KEY`; wired async JSON submission in `ContactForm.jsx` (`react-hook-form`) and moved status styles into `ContactForm.module.css`.

### Theme Reactivity, Contrast & Icons

* **Global Tokens & Anchors:** Standardized CSS custom properties and `[data-theme='dark']` / `[data-theme='light']`; fixed hero scroll-indicator contrast in light mode; added `#about`, `#projects`, `#skills`, `#contact` IDs and `html { scroll-behavior: smooth; }`.
* **Task 1.1 (Lighthouse Border):
** Replaced hardcoded blue border in `About.module.css` with theme-aware custom properties (`index.css` / `[data-theme='light']`).
* **Task 1.2 (Projects Contrast):
** Updated `Projects.module.css`, `ProjectCard.module.css`, and `projectCardList/ProjectCardList.module.css` for high-contrast body text (`var(--text-primary)` / `#ffffff`), blue-accented titles (`>= 4.5:1` contrast), and trimmed duplicate rules.
* **Task 1.3 (Social Icons):** Replaced static blue overrides in `Footer.module.css` and `Burger.module.css` with theme custom properties and light-mode hover contrast.

### Layout, Navigation & Media

* **Hero (`HeroCard`):**

Replaced `#0ee1ac` with 5-layer theme reactivity (blue cybernetic / gold accents), `100vw` full-bleed breakout, `clamp()` typography, and `vite-imagetools` `<picture>` (`herophoto.jpg`).

* **About, Projects & Skills:

** Set `.modularBox` glass (`rgba(10, 20, 30, 0.6)` + `15px` blur); `1.2fr 2fr` desktop grid and zero-CLS `<picture>` (`aboutphoto.jpg` `< 8 kB`); Flexbox `ProjectCard` with scroll-sync parallax; `1.08` hover scale on Skills.

* **Burger & Footer:**

Full-bleed `100dvh` (`position: fixed; inset: 0;`) overlay aligned to `10vw` spine (`translateY(-50%)` rotation, `var(--accent-gold)`, `pointer-events` protection); footer aligned to `12.5vw` spine; touch targets at least `44px` (`clamp(44px, 6vw, 56px)`).

* **Mobile & Avatar (Tasks 2.1–2.4):

** Centered flex-wrapped mobile social icons (`375px` safe); locked `aspect-ratio` and `inset: 0` overlay alignment on avatar layers; framed `.avatarWrapper` / portrait positioning (`imgNoLight` → `imgMinBlue` → `imgBlueLight` in dark mode) and reviewed delivery flow.

* **Boat Icon (Task 4.1) & Scaling:**

 Kept `BoatIcon` artwork at `clamp(42px, 7.5vw, 90px)`, `rotateX(6deg)` with `-180deg` / `0deg` `rotateY`, `0.95` position dampening, and `0.97` turn dampening; added `1600px+` and `2200px+` tiers (`max-width: 1950px`) and verified preview server (`port 4173`) / iOS `-webkit-backdrop-filter`.

## 2. Open & Reference Specs

* **Remaining Task:** **Task 3.1** —
Calibrate viewport section landing (`scroll-margin-top` or smooth scroll helper) so `#about`, `#skills`, `#projects`, and `#contact` land mid-viewport without top clipping.
* **Uncommitted / Wrap-Up Notes:** Earlier notes listed unstaged edits in `src/index.css`, `src/components/ProjectCard/ProjectCard.module.css`, `src/components/ProjectCard/projectCardList/ProjectCardList.module.css`, and `Docs/currenttask.md`.
* **Key Values:**
Dampening `0.95` (turn `0.97`), centering `rect.height / 2`, spine `10vw` (footer `12.5vw`), hover scale `1.08`, video `< 2.0MB` (`1.8MB` actual), About image `< 8KB`>.
[X]Remove the missing Classic Anya project first and save.done 
[x] Defined a clean 3-card mobile-first grid adjustment for ProjectCardRender.module.css 
Audited SocialFollow.jsx, SocialFollow.module.css, Footer.jsx, and Footer.module.css.

Replaced placeholder tutorial URLs with your real GitHub profile ([https://github.com/dkzanz1](https://github.com/dkzanz1)) and LinkedIn link, and dropped unused social icons (YouTube, Twitter, Instagram, Facebook).

Verified the updated links work live.

Cleaned up GitHub visibility so showcase repos stay public.

 DoD[x] verify all SocialFollow and Footer links.

 [x] **Task 4.2: Audit Social Links & External Destinations (Item 7)**

  [x]* Review active social icons across Hero and Footer sections.
  * Prune or hide placeholder links (e.g., unused Facebook links).

  sub note:-
  Task 4.2 Status: Complete
Burger Menu / Nav: Verified (About, Skills, Projects, Contact scroll cleanly; no unused socials).

Footer Socials: Verified (GitHub and LinkedIn both open live profile pages).

Placeholder Links: Pruned / none active.