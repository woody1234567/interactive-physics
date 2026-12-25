---
name: interactive-physics-chapter-builder
description: >-
  Converts a chapter PDF from "By chapters/" directly into this repository's
  quick-review multi-page interactive Nuxt 3 + Nuxt UI v3 physics site: a
  chapter Table of Contents directory (/chapters/<N>), standalone two-page
  concept modules (Page 1: interactive physics simulator/SVG visualization;
  Page 2: 3 MCQs + flashcards + application problems), and a comprehensive
  chapter review page (/chapters/<N>/review with 10 cross-concept MCQs), with
  Traditional Chinese UI + English physics terms, mobile-first layout, dark
  mode, Vitest tests, and localStorage progress. Pauses after textbook analysis
  for user approval of the concept breakdown and interactive design before
  writing code. Use when the user asks to convert, build, or add a physics
  textbook chapter to this interactive physics site.
---

# Interactive Physics Chapter Builder (Quick-Review Multi-Page Layout)

## Overview

End-to-end workflow for transforming any chapter PDF in `By chapters/` directly into a complete, tested, responsive (mobile-first), dark-mode-ready, static-prerendered **Nuxt 3 + Nuxt UI v3 + Tailwind CSS v4** interactive physics chapter using this repository's **quick-review multi-page architecture**:

1. **Chapter Directory (TOC)**: `/chapters/<N>` (`pages/chapters/<N>/index.vue`) using `<ChapterTocShell>`
2. **Standalone Two-Page Concept Modules** using `<ConceptPageShell>`:
   - **Page 1 — Interactive Lesson / Simulator**: `/chapters/<N>/<slug>` (`pages/chapters/<N>/[concept]/index.vue`) with a focused interactive physics simulator / SVG diagram
   - **Page 2 — Concept Practice**: `/chapters/<N>/<slug>/practice` (`pages/chapters/<N>/[concept]/practice.vue`) with **3 multiple-choice questions**, matching bilingual flashcards, and calculation/reasoning problem(s)
3. **Comprehensive Chapter Review**: `/chapters/<N>/review` (`pages/chapters/<N>/review.vue`) with a **10-question cross-concept mixed quiz**, all chapter flashcards, all application problems, and quick-jump concept status chips.

> [!IMPORTANT]
> **Self-Contained Beginner-First Principle (Zero-Textbook-Prerequisite & No Textbook References in UI)**:
> Always design every chapter for a **complete beginner who has NEVER heard of or read the textbook**. The site is a standalone interactive general physics course, NOT a companion workbook. Every concept simulator must introduce its own background story, everyday phenomenon, engineering/real-world dilemma, and core definitions directly on the page before asking the learner to manipulate sliders, free-body diagrams, trajectories, charts, or quizzes. **Do NOT expose textbook section codes (`1.2`, `4.5`), figure/table numbers (`Figure 4.1`, `Table 12.1`), page numbers, or textbook/author citations (`Cutnell`, `Johnson`, `Young`, `Physics`) in the rendered UI**—present everything naturally as self-contained physics topics.

See [Chapter Architecture & Conventions](./references/chapter-architecture.md) for exact file paths, route templates, `ChapterConceptMap` schema, narrative callout patterns, Nuxt UI v3 component mapping, semantic color tokens, dark mode / SVG rules, and `useLearningProgress` integration.

## Dependencies

- No external skills or APIs required.
- Uses built-in file reading/editing tools (`read_file`, `write_file`, `edit_file`) and `run_command` with **`pnpm`** (never `npm` or `npx`).
- This repo runs `@nuxt/ui@^3` on Nuxt 3 with Tailwind CSS v4. Consult installed `@nuxt/ui` v3 APIs if checking exact props/slots.

## Quick Start

When the user asks, for example: *"幫我把 Chapter 3 轉成互動式教學"* or *"Build Chapter 4 from By chapters/"*:

1. Read `By chapters/chapter <N>.pdf` (use chunked page reads if the PDF is long).
2. Present the structured **concept breakdown & interactive design proposal** and **wait for user confirmation**.
3. Implement physics math/logic + Vitest tests (`utils/ch<NN>Phys.ts`, `tests/ch<NN>Phys.test.ts`), chapter concept manifest + integrity tests (`data/chapterConcepts/ch<NN>.ts`, `tests/ch<NN>Concepts.test.ts`), interactive concept components (`components/chapters/ch<NN>/concepts/*.vue`), the 4 chapter route files (`pages/chapters/<N>/*`), and registration in `data/chapters.ts` + `nuxt.config.ts`.
4. Verify with `pnpm test`, `pnpm typecheck`, and `pnpm generate`, then commit locally.

## Workflow

### Step 1. Inspect Textbook PDF

- Locate `By chapters/chapter <N>.pdf` (if not found, list `By chapters/` to confirm the exact filename and report if missing).
- Read the PDF thoroughly (reading in manageable page ranges, e.g., 8–12 pages at a time with `ContentLayers: ["page_text"]`, plus `page_image` when inspecting important vector diagrams, graphs, or equations that lose formatting in text).
- Extract:
  - Chapter number, curriculum Part, English title, and Traditional Chinese title.
  - Opening phenomenon / real-world hook.
  - All major sections, Learning Objectives, and key Figures / Tables.
  - Quantitative formulas, physical constants, SI units, vector vs. scalar conventions, sign conventions, and limiting/edge cases.
  - In-chapter **Examples**, **Check Your Understanding**, **Reasoning Strategies**, **Physics of...** boxes, and conceptual questions.
  - End-of-chapter **Concept Summary**, key equations, and representative quantitative/conceptual problems.

### Step 2. Propose Concept Breakdown & Interactive Design & PAUSE (Mandatory Gate)

> [!IMPORTANT]
> **NEVER write code or modify project files before the user confirms the proposal.**

Present a concise, structured proposal in Traditional Chinese covering:
1. **Thematic Concept Groups**: 2–4 groups with `indigo` / `amber` / `emerald` accents.
2. **Individual Concept Modules**: ordered list with `slug` (e.g., `c1-projectile-motion`), `badge` (e.g., `3-1`), Zh/En title, the **self-contained background story / everyday phenomenon hook（背景故事／情境導引）** opening each concept, and the concrete interactive simulator/SVG/explorer planned for Page 1 so **every concept's Page 1 is genuinely interactive**:
   - **Kinematics & Vectors**: interactive vector addition/component decomposition planes, motion graph sliders (`x-t`, `v-t`, `a-t` with slope/area highlights), parabolic projectile trajectory sandboxes, relative velocity frame switchers.
   - **Dynamics, Energy, Momentum & Rotation**: interactive free-body diagrams (FBD) with scaled force arrows, inclined-plane friction sliders, uniform circular motion / banked-curve visualizers, kinetic/potential energy bar charts, elastic/inelastic collision simulators, torque & moment-of-inertia rotators.
   - **Oscillations, Fluids & Thermodynamics**: SHM mass-spring/pendulum animations + phase/energy plots, Archimedes buoyancy & Bernoulli pipe-pressure visualizers, heat-conduction/radiation comparators, Maxwell-Boltzmann/ideal-gas piston boxes, P–V process diagrams & Carnot engine efficiency loops.
   - **Waves, Sound & Optics**: transverse/longitudinal wave superposition & beat builders, standing-wave harmonics explorers, Doppler wavefront rings, Snell refraction / total internal reflection benches, spherical mirror & thin-lens ray tracers, double-slit/single-slit diffraction & interference intensity plots.
   - **Electricity, Magnetism & Circuits**: interactive point-charge electric field lines & equipotential maps, Gauss symmetry explorers, DC/series-parallel/RC/RLC circuit analyzers & phasor diagrams, Lorentz force right-hand-rule visualizers, Faraday induction coils & transformers.
   - **Modern Physics & Nuclear**: special relativity time-dilation/length-contraction light-clock simulators, photoelectric effect stopping-potential plots, de Broglie matter-wave & uncertainty explorers, Bohr hydrogen energy-level transitions, nuclear decay curves, binding-energy-per-nucleon charts, and Standard Model / Hubble expansion explorers.
   - **Flexible Concept Count**: decompose based on the chapter's actual conceptual density (typically **5–12 concepts**)—do NOT force a fixed count. Each distinct law, mechanism, or major phenomenon should get its own focused concept module when combining them would overcrowd a single page.
3. **Assessment Plan**: per-concept flashcards (≥ 2 per concept), **exactly 3 MCQs per concept**, ≥ 1 self-contained calculation/reasoning problem per concept, and **10 cross-concept MCQs** for `/chapters/<N>/review`.
4. **Planned File List**: `utils/ch<NN>Phys.ts`, `tests/ch<NN>Phys.test.ts`, `data/chapterConcepts/ch<NN>.ts`, `tests/ch<NN>Concepts.test.ts`, `components/chapters/ch<NN>/concepts/*.vue`, and `pages/chapters/<N>/*`.

Wait for explicit user approval or adjustments before proceeding to Step 3.

### Step 3. Core Physics Engine Logic & Unit Tests

- Extract deterministic physics calculations (kinematics, vector math, force equilibrium, energy/momentum conservation, rotational dynamics, thermodynamic work/efficiency, wave interference, circuit impedance, ray optics, Lorentz factor, decay kinetics, SVG coordinate helpers) into pure TypeScript functions under `utils/ch<NN>Phys.ts` (zero-padded 2-digit chapter number, e.g., `ch03Phys.ts`).
- Use **relative imports only** inside `utils/` if importing shared types, so Vitest resolves them cleanly without Nuxt `~/` aliases.
- Write Vitest unit tests in `tests/ch<NN>Phys.test.ts` verifying key textbook numerical examples, limiting cases (e.g., `θ = 0°`, `θ = 90°`, `μ = 0`, `v → 0`, `v → c`, resonance `ω = ω₀`), conservation laws, and SVG helper outputs.
- Run `pnpm test` and confirm all physics logic tests pass before building UI components.

### Step 4. Author Chapter Concept Manifest & Integrity Tests

Create `data/chapterConcepts/ch<NN>.ts` exporting `CH<NN>_CONCEPT_MAP: ChapterConceptMap`:
- **Relative imports only** (`import type { ChapterConceptMap } from './types'`), because both Vitest and `nuxt.config.ts` import this module directly without Nuxt's `~/` alias.
- Fill `chapterNumber`, `chapterKey` (`ch<NN>`), `partLabel`, `titleZh`, `subtitleEn`, and `introStory` (concise beginner-friendly everyday physics framing with zero textbook page/figure/section numbers or author citations).
- `groups`: 2–4 thematic groups with `color: 'indigo' | 'amber' | 'emerald'`.
- `concepts`: ordered list of `ChapterConceptMeta`:
  - `slug`: short kebab-case identifier (e.g., `c1-vector-components`, `c3-projectile-motion`).
  - `badge`: e.g., `3-1`, `3-2`, …
  - `learnSectionId`: `ch<NN>-c<k>-learn`, `practiceSectionId`: `ch<NN>-c<k>-practice`.
  - `flashcards`: ≥ 2 key physics terms per concept (`id`, `termZh`, `termEn`, `definition`, `example`) with clean symbols, SI units, and everyday examples—no textbook page citations.
  - `quizQuestions`: **exactly 3 MCQs per concept** with globally unique IDs within the chapter (`c1-q1`, `c1-q2`, `c1-q3`, …), 4 options (`a`–`d`), valid `correctId`, and clear Traditional Chinese explanations.
  - `problems`: ≥ 1 self-contained calculation, derivation, or conceptual-reasoning problem per concept (all required constants/data stated inline) with step-by-step `solution: string[]`.
- `reviewSectionId`: `ch<NN>-review`.
- `reviewQuizQuestions`: **exactly 10 cross-concept comprehensive MCQs** (`rev-q1` … `rev-q10`, distinct from all concept quiz IDs) covering the entire chapter.

Create `tests/ch<NN>Concepts.test.ts` verifying:
- Concept count, valid `groupId`s, unique slugs, ≥ 2 flashcards and ≥ 1 problem per concept, and `concepts.length * 2 + 1` unique section IDs.
- Exactly 3 MCQs per concept, 10 review MCQs, 4 options per MCQ, valid `correctId`s, and globally unique question IDs across concepts and review.
- `getConceptBySlug`, `getAdjacentConcepts`, `getAllChapterFlashcards`, `getAllChapterProblems`, `countAnsweredQuizQuestions`, `countCorrectQuizAnswers`, and `computeChapterConceptProgress`.

### Step 5. Build Interactive Concept Lesson Components

Create one focused Vue component per concept under `components/chapters/ch<NN>/concepts/*.vue`, following [references/chapter-architecture.md](./references/chapter-architecture.md) strictly:
- **Interaction & Progress**: Emit `defineEmits<{ (e: 'complete'): void }>()` on meaningful user interaction; import all calculations/SVG helpers from `~/utils/ch<NN>Phys`.
- **Self-Contained Storytelling (Beginner-First, No Textbook References in UI)**:
  - Open each lab with a concise **背景故事／情境故事** narrative box (2–4 sentences) setting an everyday phenomenon or engineering problem and posing the core physics question *before* showing controls or diagrams.
  - Explain prerequisite terms, coordinate axes, and sign conventions inline in plain language when first used.
  - Never display textbook page numbers, figure/table numbers (`Figure 4.1`, `Table 12.1`), textbook sub-section codes (`4.2`), or textbook/author names anywhere in the rendered UI.
- **Language & Physics Notation**:
  - Traditional Chinese (繁體中文) UI and explanations, pairing key physics terms with English in parentheses, e.g., `向心加速度（Centripetal Acceleration）`.
  - Format quantities cleanly with SI units (`m/s`, `m/s²`, `N`, `J`, `W`, `Pa`, `kg·m/s`, `T`, `V`, `Ω`, `Hz`, `eV`), Unicode subscripts/superscripts/symbols (`v₀`, `x²`, `θ`, `ω`, `Δt`, `λ`, `μₛ`, `ε₀`, `γ`, `× 10⁸`), and clear vector distinction (`v⃗`, `F⃗`, `E⃗`, `B⃗`).
- **Nuxt UI v3 + SVG Diagrams**:
  - Use Nuxt UI v3 components (`UButton`, `UBadge`, `USlider`, `UTabs`, `UAccordion`, `UAlert`, `UTooltip`, `UProgress`, `UIcon`) and local `i-lucide-*` icons.
  - Include a **"重設預設值"** `<UButton icon="i-lucide-rotate-ccw" variant="soft" color="neutral" size="xs">` in customizable simulators.
  - Keep custom interactive SVGs responsive (`viewBox`, `w-full h-auto max-w-full select-none`, labeled axes with units, clear arrow markers for vectors, SVG text `>= 10px` and preferably `11px`–`12px`, never `text-[8px]`/`text-[9px]`).
  - For animated motion simulations (e.g., SHM, orbits, waves, projectiles), include clean play/pause/reset controls and clean up `requestAnimationFrame` on `onBeforeUnmount`.
- **Responsive Design (Mobile-First)**:
  - Outer section padding `p-4 sm:p-6` or `p-4 sm:p-6 lg:p-8` (never bare `p-6 sm:p-8`); stack header + action button with `flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`.
  - Stack multi-column simulators vertically on small screens (`grid-cols-1 lg:grid-cols-2` or `grid-cols-1 lg:grid-cols-12`); never use unprefixed `grid-cols-3` or higher; reserve unprefixed `grid-cols-2` strictly for compact numeric KPI pairs.
  - Add `min-w-0` on flex/grid children holding charts/tables/long text; wrap every `<table>` in `<div class="w-full overflow-x-auto">`; wrap button groups in `flex flex-wrap gap-2`; avoid hardcoded pixel widths (`w-[...px]`).
- **Dark Mode Support**:
  - Pair all light-mode surfaces, borders, and text with `dark:` `slate` tokens (`bg-white dark:bg-slate-900`, `border-slate-200 dark:border-slate-800`, `text-slate-900 dark:text-slate-100`, `text-slate-600 dark:text-slate-400`) and low-opacity dark callout fills (`dark:bg-indigo-950/35`, `dark:bg-amber-950/30`).
  - Use `var(--phys-svg-*)` CSS variables from `assets/css/main.css` in SVGs instead of hardcoded light-only hex colors, and pair `fill-slate-*` with `dark:fill-slate-*`.

### Step 6. Create the 4 Chapter Route Files

> [!CAUTION]
> If a legacy `pages/chapters/<N>.vue` file exists, **MUST delete it** when creating `pages/chapters/<N>/index.vue` (keeping both breaks Nuxt child routing).

Create these 4 files under `pages/chapters/<N>/`:
1. `pages/chapters/<N>/index.vue` — renders `<ChapterTocShell :concept-map="CH<NN>_CONCEPT_MAP" />`.
2. `pages/chapters/<N>/[concept]/index.vue` — maps each `slug` to its concept lesson component, wraps in `<ConceptPageShell :concept-map="CH<NN>_CONCEPT_MAP" :concept="concept" page="learn">`, throws 404 via `createError` for unknown slugs, and renders the Quick Completion Bar (`標記教學已完成`).
3. `pages/chapters/<N>/[concept]/practice.vue` — wraps in `<ConceptPageShell ... page="practice">` with `<AssessmentQuickCheckQuiz>` (marks `practiceSectionId` complete on finishing all 3 questions), `<AssessmentFlashcardDeck>`, and `<AssessmentProblemsAccordion>`.
4. `pages/chapters/<N>/review.vue` — renders the chapter review banner, quick-jump concept status strip, `<AssessmentQuickCheckQuiz>` with `reviewQuizQuestions` (marks `reviewSectionId` complete), `<AssessmentFlashcardDeck>` with `getAllChapterFlashcards`, `<AssessmentProblemsAccordion>` with `getAllChapterProblems`, and bottom navigation back to `/chapters/<N>` and forward to `/chapters/<N+1>` (if available) or `/`.

### Step 7. Register Chapter & Prerender Routes

1. **`data/chapters.ts`**:
   - Update Chapter `<N>`: set `status: 'available'`, refine `description` if needed, set `estimatedMinutes` appropriately, set `interactiveCount` to `CH<NN>_CONCEPT_MAP.concepts.length`, and set `totalProgressUnits` to `CH<NN>_CONCEPT_MAP.concepts.length * 2 + 1`.
2. **`nuxt.config.ts`**:
   - Import `CH<NN>_CONCEPT_MAP` from `./data/chapterConcepts/ch<NN>` and append it to `refactoredConceptMaps` (which automatically adds `/chapters/<N>`, every `/chapters/<N>/<slug>`, `/chapters/<N>/<slug>/practice`, and `/chapters/<N>/review` to `nitro.prerender.routes`).

### Step 8. Automated Verification & Local Commit (Strict Gate)

Run all three verification commands using **`pnpm`** (never `npm` or `npx`):

```powershell
pnpm test
pnpm typecheck
pnpm generate
```

- All existing and new Vitest tests (`ch<NN>Phys.test.ts`, `ch<NN>Concepts.test.ts`, etc.) must pass.
- `pnpm typecheck` must exit with code 0.
- `pnpm generate` must prerender `/`, `/chapters/<N>`, all concept learn/practice routes, and `/chapters/<N>/review` cleanly.
  - **Windows Sandbox Note**: If `pnpm generate` fails with a transient `EPERM: operation not permitted, mkdir ...`, retry the exact command up to twice before treating it as a real error.
- **Mobile & Dark-Mode Self-Check**: Verify all new components under `components/chapters/ch<NN>/concepts/` have no unprefixed `grid-cols-3+`, no fixed pixel widths (`w-[...px]`), no unwrapped `<table>` elements, no `< 10px` SVG text (`text-[8px]`/`text-[9px]`), proper `p-4 sm:p-6` padding, and `dark:` / `var(--phys-svg-*)` dark-mode coverage.
- Only after all checks succeed, stage only the chapter's related files (never `By chapters/`) and create a local `git commit` using Conventional Commits (e.g., `feat(ch<NN>): add Chapter <N> interactive quick-review module`). Do **not** run `git push` unless explicitly requested.

## Common Pitfalls to Avoid

1. **Skipping the Step 2 confirmation gate**: Always pause after analyzing the PDF so the user can approve or adjust the concept breakdown and interactive simulators before any code is written.
2. **Using `npm` or `npx` instead of `pnpm`**: Always use `pnpm` for all commands in this repository.
3. **Using `~/` alias inside `data/chapterConcepts/*` or `utils/*`**: Vitest and `nuxt.config.ts` do not resolve Nuxt's `~/` alias in plain data/utility modules—always use relative imports (`./types`, `../assessments/types`).
4. **Forgetting `totalProgressUnits` in `data/chapters.ts` or `refactoredConceptMaps` in `nuxt.config.ts`**: Leaving out `totalProgressUnits` breaks home-page progress math (`concepts.length * 2 + 1`); leaving out `nuxt.config.ts` causes `pnpm generate` to skip dynamic `[concept]` routes.
5. **Reusing quiz question IDs across concept practice and comprehensive review**: Keep concept IDs (`c<k>-q1..3`) distinct from review IDs (`rev-q1..10`) so `useLearningProgress` stores answers independently.
6. **Hardcoding numbers in Vue templates instead of tested utilities**: Always keep physics equations, sign conventions, and numerical examples in `utils/ch<NN>Phys.ts` with Vitest coverage so SVG diagrams and readouts never drift out of sync.
7. **Forgetting to cancel animation frames**: If a simulator uses `requestAnimationFrame` or `setInterval`, always cancel it in `onBeforeUnmount`.
8. **Assuming the learner has read the textbook or exposing textbook mappings**: Never jump straight into formulas without a self-contained background story, and never display textbook page numbers, figure/table numbers (`Figure 4.1`, `Table 12.1`), section codes (`4.2`), or textbook/author names in the rendered UI.
9. **Using Nuxt UI v4-only APIs or chemistry CSS tokens**: Stick to `@nuxt/ui@^3` components, `indigo`/`amber`/`emerald` group accents, and `var(--phys-svg-*)` SVG tokens.
10. **Desktop-only layouts or light-mode-only styling**: Never use unprefixed `grid-cols-3+`, bare `p-6 sm:p-8`, fixed pixel widths, `< 10px` SVG labels, unwrapped tables, or bare `bg-white`/`text-slate-900`/hardcoded SVG hex colors without `dark:` variants and `var(--phys-svg-*)`.
