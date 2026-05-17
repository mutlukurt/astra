# Astra Model House

Astra Model House is a futuristic fashion and model agency landing page built with Next.js, Tailwind CSS, custom AI-generated editorial visuals, Google Fonts, and polished responsive navigation.

The project focuses on a dark cinematic art direction: black surfaces, violet light, sci-fi fashion imagery, grid structure, large editorial typography, and high-contrast campaign-style sections.

## Tech Stack

- **Next.js**: App Router based React framework.
- **React**: Component-based UI rendering.
- **TypeScript**: Typed application code.
- **Tailwind CSS v4**: Utility-first styling through `@import "tailwindcss"` and PostCSS.
- **Turbopack**: Development/build pipeline via Next.js scripts.
- **next/font/google**: Self-hosted Google Fonts integration.
- **lucide-react**: UI icons for navigation, CTA buttons, scroll affordances, and section details.
- **simple-icons**: Brand/social icons for Instagram, TikTok, X, and Behance.
- **ESLint / eslint-config-next**: Next.js linting setup.

## Typography

Google Fonts are loaded through `next/font/google` in `src/app/layout.tsx`.

Used font families:

- **Space Grotesk**: Main interface/body font.
- **Syne**: Large editorial headings and expressive display typography.
- **Orbitron**: Futuristic brand, counters, labels, and technical microcopy.

The font variables are exposed globally and used through CSS utility classes:

- `.font-display`
- `.font-brand`

## Visual Assets

All major visuals are custom generated bitmap assets stored in `public/`.

- `public/hero-figure.png`: Main cinematic hooded figure hero image.
- `public/card-model.png`: Feature card editorial model image.
- `public/services-runway.png`: Services section campaign visual.
- `public/talent-collective.png`: Talent Lab portrait visual.
- `public/join-portal.png`: Final application CTA background visual.

The original reference image is not used as a site asset. It was only used as a visual direction reference while creating original imagery and layout language.

## Key Features

- Full-screen cinematic hero section.
- Fixed responsive navigation.
- Mobile/tablet hamburger menu.
- Click-driven active navigation state.
- Smooth scrolling between sections.
- Desktop and mobile CTA paths.
- Services section with structured agency offerings.
- Talent Lab section with metrics.
- Method/process section.
- Final application CTA panel with a dedicated original background image.
- Responsive layouts for desktop, tablet, and mobile.
- Custom CSS polish for:
  - grid guide lines,
  - soft side fades on hero imagery,
  - animated scroll affordance,
  - glass-like navigation surfaces,
  - high-contrast CTA panels.

## Project Structure

```txt
src/
  app/
    globals.css      Global Tailwind/CSS styling and visual system
    layout.tsx       Root layout, metadata, Google Fonts
    page.tsx         Main landing page sections
  components/
    site-nav.tsx     Responsive fixed navigation and hamburger menu

public/
  hero-figure.png
  card-model.png
  services-runway.png
  talent-collective.png
  join-portal.png
```

## Scripts

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

Run linting:

```bash
npm run lint
```

## Dependencies

Runtime dependencies:

- `next`
- `react`
- `react-dom`
- `lucide-react`
- `simple-icons`

Development dependencies:

- `typescript`
- `tailwindcss`
- `@tailwindcss/postcss`
- `eslint`
- `eslint-config-next`
- `@types/node`
- `@types/react`
- `@types/react-dom`

## Responsive Notes

The site is designed around three main breakpoints:

- **Desktop**: Full pill navigation, large editorial hero composition, multi-column sections.
- **Tablet**: Hamburger menu, adjusted hero image positioning, simplified navigation density.
- **Mobile**: Compact hamburger menu, reduced hero background scale, stacked content sections, adjusted CTA panel composition.

## Design Direction

The interface follows a premium sci-fi fashion agency style:

- restrained black base,
- violet and magenta light accents,
- editorial oversized typography,
- glass-like navigation,
- cinematic generated campaign imagery,
- minimal decorative noise,
- strong section rhythm and negative space.

## Current Status

The project is ready for further product polish, content edits, animation refinement, and deployment preparation.
