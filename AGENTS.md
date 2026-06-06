# AGENT.md — Project Rules & Guidelines

> This file is the single source of truth for AI agents working on this project.
> Read this ENTIRE file before writing any code or making any decisions.

---

## 1. Project Overview

- **Project Name:** Porto Pranawa
- **Type:** Fullstack Developer Portfolio Website
- **Owner:** Pranawa
- **Purpose:** A premium, modern, and visually stunning personal portfolio to showcase projects, skills, experience, and provide a way for potential clients/employers to get in touch.

---

## 2. Tech Stack

### Core Framework
- **Next.js 15** (App Router) — Use `app/` directory, NOT `pages/`.
- **React 19** — Use functional components only. No class components.
- **TypeScript** — Strict mode enabled. No `any` types unless absolutely unavoidable (and must be commented with reason).

### Styling
- **Tailwind CSS v4** — Primary styling method.
- **Framer Motion** — For all animations, transitions, and scroll-based effects.
- **CSS Modules** — Only if Tailwind alone can't solve a specific case.

### Backend / Data
- **Next.js API Routes** (`app/api/`) — For backend logic (contact form, etc.).
- **Server Components** — Default. Only use `"use client"` when the component genuinely needs client-side interactivity (hooks, event handlers, browser APIs).
- **Server Actions** — Preferred over API routes for form submissions and mutations when possible.

### Database (if needed later)
- **Prisma ORM** + **PostgreSQL** (e.g., Supabase or Neon) — Only add when a feature requires persistent data storage.

### API Documentation
- **Swagger (OpenAPI)** — All API routes must have a corresponding Swagger spec.
- Use `next-swagger-doc` + `swagger-ui-react` for auto-generated interactive API docs.
- Swagger UI accessible at `/api-docs` route in development.
- Every API route must include JSDoc comments with `@swagger` annotations.

### Deployment
- **Vercel** — Target deployment platform for both staging and production.
- Use Vercel's Edge Functions, Image Optimization, and other native features where beneficial.

### Package Manager
- **npm** — Use `npm` for all package management. Do not use `yarn`, `pnpm`, or `bun`.

---

## 3. MCP & Skills (AI Agent Tools)

### Context7 MCP (Library Documentation)
- **Purpose:** Always use Context7 MCP to look up the latest, version-accurate documentation for any library before writing code.
- **When to use:** Before using ANY library API (Next.js, Tailwind, Framer Motion, Prisma, etc.), resolve the library ID and fetch up-to-date docs.
- **Why:** Prevents hallucinated APIs, deprecated methods, and version mismatches.
- **Priority:** This is the FIRST tool to use before writing any code that uses an external library.

### Emil Kowalski Design Engineering Skill (Animations)
- **Source:** `https://github.com/emilkowalski/skill` (skill: `emil-design-eng`)
- **Purpose:** Provides design engineering principles for UI polish and animations.
- **Core Principles:**
  - Animations must stay under **300ms** for UI interactions.
  - Only animate `transform` and `opacity` for performance.
  - Use custom **cubic-bezier** or **spring** easing — never default CSS easing.
  - Always respect `prefers-reduced-motion` for accessibility.
  - Use **Framer Motion** for React animations, following Emil's patterns.
- **When to use:** When building any interactive component, hover effect, page transition, modal, toast, drawer, or scroll animation.
- **Install:** `npx skills add https://github.com/emilkowalski/skill --skill emil-design-eng`

### UI/UX Pro Max Skill (Design Intelligence)
- **Source:** `https://github.com/nextlevelbuilder/ui-ux-pro-max-skill`
- **Purpose:** AI-powered design system generator that provides industry-specific design intelligence.
- **Capabilities:**
  - Generates complete design systems (colors, typography, patterns, effects).
  - 67 UI styles, 161 color palettes, 57 font pairings, 99 UX guidelines.
  - Industry-specific reasoning rules and anti-pattern detection.
  - Pre-delivery checklist validation.
- **Install:** `npm install -g uipro-cli && uipro init --ai antigravity`
- **When to use:** When starting a new page/section, or when needing design system recommendations.
- **Design System Persistence:** Use `--persist` flag to save design systems to `design-system/MASTER.md`.

### Other MCPs (to be added as needed)
- GitHub MCP — For repo management and CI/CD integration.
- Supabase MCP — If/when database features are added.

---

## 4. Design & Aesthetics Rules

### Design Philosophy
- **Premium & Modern** — The portfolio must feel high-end. Think: Apple, Linear, Vercel-level design quality.
- **Dark Mode First** — Default theme is dark. Light mode is optional/secondary.
- **Glassmorphism** — Use frosted glass effects on cards and modals.
- **Micro-animations** — Every interactive element should have subtle hover/focus/active animations.
- **Smooth Scroll** — Use smooth scrolling and scroll-triggered animations.

### Color Palette
- Use a curated dark palette. Avoid generic colors.
- Primary background: Deep dark (e.g., `#0a0a0a`, `#111111`)
- Accent color: A vibrant gradient (e.g., blue-to-purple, or cyan-to-emerald)
- Text: White (`#fafafa`) for headings, muted gray (`#a1a1aa`) for body text.
- Define all colors as CSS custom properties or Tailwind theme extensions.

### Typography
- Use **Inter** or **Geist** from Google Fonts / Next.js Font optimization.
- Headings: Bold, large, with gradient text effects where appropriate.
- Body: Clean, readable, with proper line-height (1.6–1.8).
- Load fonts via `next/font` for performance (no external CDN links).

### Layout
- Responsive: Mobile-first design approach.
- Max content width: `1200px` centered.
- Generous whitespace and padding.
- Use CSS Grid and Flexbox. No floats.

### Images & Media
- Use `next/image` for ALL images (automatic optimization).
- Use WebP/AVIF formats where possible.
- Always include `alt` text for accessibility.
- Generate images when needed — never leave broken image placeholders.

---

## 5. Project Structure

```
portopranawa/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata, providers)
│   ├── page.tsx            # Home / Landing page
│   ├── about/
│   │   └── page.tsx        # About me page
│   ├── projects/
│   │   ├── page.tsx        # Projects listing
│   │   └── [slug]/
│   │       └── page.tsx    # Individual project detail
│   ├── contact/
│   │   └── page.tsx        # Contact form
│   ├── api/
│   │   └── contact/
│   │       └── route.ts    # Contact form API
│   └── globals.css         # Global styles & Tailwind imports
├── components/
│   ├── ui/                 # Reusable UI primitives (Button, Card, Badge, etc.)
│   ├── sections/           # Page sections (Hero, About, ProjectGrid, etc.)
│   └── layout/             # Layout components (Navbar, Footer, Container)
├── lib/
│   ├── utils.ts            # Utility functions (cn(), formatDate, etc.)
│   ├── constants.ts        # Site-wide constants (links, metadata, socials)
│   └── types.ts            # Shared TypeScript types/interfaces
├── data/
│   └── projects.ts         # Project data (title, description, tech, links, images)
├── public/
│   ├── images/             # Static images
│   ├── icons/              # Favicon, app icons
│   └── resume.pdf          # Downloadable resume (if needed)
├── design-system/
│   ├── MASTER.md           # Global design system (generated by UI/UX Pro Max)
│   └── pages/              # Page-specific design overrides
├── AGENT.md                # This file
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── package.json
└── .env.local              # Environment variables (never commit secrets)
```

---

## 6. Coding Standards

### General
- Write clean, readable, self-documenting code.
- Prefer composition over inheritance.
- Keep components small and focused (< 150 lines ideally).
- Extract reusable logic into custom hooks (`hooks/`) or utility functions (`lib/`).

### Naming Conventions
- **Components:** PascalCase (`HeroSection.tsx`, `ProjectCard.tsx`)
- **Utilities/Hooks:** camelCase (`useScrollAnimation.ts`, `formatDate.ts`)
- **CSS classes:** kebab-case if using CSS Modules
- **Files:** Match the default export name

### Imports
- Use absolute imports with `@/` alias (maps to project root).
  ```ts
  import { Button } from "@/components/ui/Button";
  import { cn } from "@/lib/utils";
  ```

### Component Pattern
```tsx
// 1. Imports
// 2. Types/Interfaces
// 3. Component definition
// 4. Export

interface ProjectCardProps {
  title: string;
  description: string;
  // ...
}

export function ProjectCard({ title, description }: ProjectCardProps) {
  return (
    // JSX
  );
}
```

### Error Handling
- Always handle loading, error, and empty states in UI.
- Use `error.tsx` and `loading.tsx` in the App Router for route-level handling.
- Never show raw error messages to users in production.

---

## 7. SEO & Performance

### Metadata
- Use Next.js `metadata` export in every `page.tsx` and `layout.tsx`.
- Include: title, description, Open Graph tags, Twitter cards.
- Use `generateMetadata()` for dynamic pages (e.g., project detail).

### Performance
- Default to Server Components (zero client JS).
- Lazy load heavy components with `next/dynamic`.
- Use `loading.tsx` for Suspense boundaries.
- Optimize images with `next/image` (sizes, priority for above-fold).
- Minimize `"use client"` — only for interactivity.

### Accessibility
- Semantic HTML (`<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`).
- All interactive elements must be keyboard accessible.
- Proper heading hierarchy (single `<h1>` per page).
- ARIA labels where visual context is insufficient.
- Color contrast must meet WCAG AA standards.

---

## 8. Git & Version Control

- **Commit messages:** Use conventional commits (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`).
- **Branch strategy:** `main` = production, `dev` = development, feature branches for new features.
- **Never commit:** `.env.local`, `node_modules/`, `.next/`, any secrets or API keys.

---

## 9. API Documentation (Swagger)

### Setup
- Install: `next-swagger-doc` for spec generation, `swagger-ui-react` for UI.
- Create `/app/api-docs/page.tsx` to render the Swagger UI.
- Create `/lib/swagger.ts` for OpenAPI spec configuration.

### API Route Annotations
Every API route (`app/api/**/route.ts`) must include JSDoc with `@swagger`:
```ts
/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit contact form
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Message sent successfully
 *       400:
 *         description: Validation error
 */
```

### Rules
- Swagger UI is only accessible in development (`NODE_ENV !== 'production'`).
- All request/response schemas must be documented.
- Include example values in schemas.

---

## 10. Deployment Strategy (Vercel)

### Environments
- **Production (`main`)** — Auto-deploys to production URL.
- **Preview (`dev` / feature branches)** — Auto-deploys to preview URLs for testing.

### Pre-Deployment Checklist
- [ ] All TypeScript errors resolved (`npm run build` succeeds).
- [ ] No `console.log` statements left in production code.
- [ ] All environment variables documented in `.env.example` and set in Vercel.
- [ ] Metadata and Open Graph images configured.
- [ ] Mobile responsive tested (375px, 768px, 1024px, 1440px).
- [ ] Lighthouse score: aim for 90+ on all categories.
- [ ] Favicon and app icons added.
- [ ] Swagger API docs verified (all endpoints documented).

---

## 11. AI Agent Behavior Rules

1. **Always read `AGENT.md` before starting any task.**
2. **Use Context7 MCP** to look up library docs before using any API.
3. **Use Emil Kowalski skill** principles for all animation/interaction work.
4. **Use UI/UX Pro Max skill** when generating design systems or starting new UI sections.
5. **Never guess library APIs** — always verify with documentation.
6. **Preserve existing comments and documentation** unless explicitly told to remove them.
7. **Ask for clarification** rather than making assumptions about design or feature requirements.
8. **Test incrementally** — build one feature at a time, verify it works, then move on.
9. **Prioritize visual excellence** — every UI element should feel polished and intentional.
10. **Never use placeholder images** — generate real images if needed.
11. **Explain non-obvious decisions** in code comments.
12. **Follow the project structure** defined in Section 5. Do not create files outside this structure without asking.
13. **Document all API routes** with Swagger annotations before marking them as complete.
