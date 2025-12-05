# Haunted Portfolio - Design Document

## Architecture

```
haunted-portfolio/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Landing.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Contact.tsx
│   │   ├── effects/
│   │   │   ├── GhostCursor.tsx
│   │   │   ├── ParticleSystem.tsx
│   │   │   ├── Lightning.tsx
│   │   │   ├── Fog.tsx
│   │   │   ├── BloodDrip.tsx
│   │   │   └── Cobwebs.tsx
│   │   ├── ui/
│   │   │   ├── TarotCard.tsx
│   │   │   ├── Tombstone.tsx
│   │   │   ├── CrystalBall.tsx
│   │   │   ├── OuijaBoard.tsx
│   │   │   └── SpookyButton.tsx
│   │   └── common/
│   │       ├── Modal.tsx
│   │       └── SkeletonLoader.tsx
│   ├── hooks/
│   │   ├── useMousePosition.ts
│   │   ├── useParallax.ts
│   │   ├── useSound.ts
│   │   └── useScrollAnimation.ts
│   ├── context/
│   │   └── SpookyContext.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── public/
│   ├── sounds/
│   └── images/
└── index.html
```

## Color Palette

```css
--blood-red: #8B0000;
--pumpkin-orange: #FF6600;
--ghost-white: #F8F8FF;
--midnight-black: #0D0D0D;
--grave-gray: #2D2D2D;
--eerie-green: #00FF41;
--phantom-purple: #4B0082;
--fog-blue: #1a1a2e;
```

## Typography
- Primary: "Creepster" for headings
- Secondary: "Nosifer" for accents
- Body: "Inter" for readability

## Animation Principles
1. Easing: Use custom easing for organic, creepy movement
2. Duration: Slow, deliberate animations (0.5s - 2s)
3. Stagger: Elements appear in sequence for dramatic effect
4. Parallax: Multiple depth layers for immersion

## Component Specifications

### GhostCursor
- SVG ghost that follows mouse with delay
- Trail of smaller ghosts fading out
- Glowing effect on hover over interactive elements

### Tombstone Card
- 3D perspective tilt on hover
- "RIP" header with project death date (creation date)
- Epitaph = project description
- Zombie hand animation on click

### OuijaBoard Form
- Wooden board texture background
- Planchette follows input focus
- Letters highlight as user types
- Spirit message animation on submit

### CrystalBall
- Glass refraction effect
- Swirling mist inside
- Text appears mystically on hover
- Pulsing glow animation

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Accessibility
- All animations respect prefers-reduced-motion
- Sound effects off by default
- High contrast text on backgrounds
- Keyboard navigation support
- ARIA labels for decorative elements
