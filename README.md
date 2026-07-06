# Jainam Prajapati — Portfolio

A dark, AI-themed portfolio built with **Next.js 14 (App Router)** and **Tailwind CSS**, populated with your resume data.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx       Root layout + metadata
  page.tsx          Assembles all sections
  globals.css       Theme tokens, fonts, background grid, animations
components/
  Navbar.tsx
  Hero.tsx
  About.tsx
  Experience.tsx
  Projects.tsx
  Skills.tsx
  Education.tsx
  Certifications.tsx
  Contact.tsx
  Footer.tsx
  SectionHeading.tsx
lib/
  data.ts           All resume content lives here — edit this file to update the site
```

## Editing your content

Everything you'd want to change (name, bio, experience, projects, skills, education, certifications, contact info) lives in **`lib/data.ts`**. You don't need to touch any component file to update text.

## Adding your resume PDF & socials

1. Drop your resume PDF into the `public/` folder and name it `resume.pdf` — the "Download Resume" buttons already link to `/resume.pdf`.
2. Update the GitHub/LinkedIn URLs (currently placeholders `https://github.com/` and `https://linkedin.com/`) in `components/Navbar.tsx`, `components/Hero.tsx`, and `components/Footer.tsx`.

## Fonts

This build uses a system-font fallback stack (defined in `app/globals.css`) instead of `next/font/google`, since the font couldn't be fetched in the sandboxed build environment used to generate this project. Once you deploy (e.g. to Vercel) or run this locally with normal internet access, you can restore Google Fonts for a closer match to the original design:

```tsx
// app/layout.tsx
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });

// then add: className={`${inter.variable} ${mono.variable}`} to the <html> tag
```

This is optional — the site looks and works fine with the system fonts already in place.

## Deploying

The easiest option is [Vercel](https://vercel.com/new) — push this folder to a GitHub repo and import it, or run:

```bash
npx vercel
```
