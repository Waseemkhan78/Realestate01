# AetherEstate 3D

Complete production-ready **3D Motion-Design Real Estate & Investor Showcase + Lead Management** web application built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Three.js (`@react-three/fiber`, `@react-three/drei`), Framer Motion, and Lucide Icons.

## Folder Structure

```text
aether-estate-3d/
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── README.md
└── src/
    ├── types/
    │   └── index.ts
    ├── data/
    │   └── mockData.ts
    ├── context/
    │   └── MotionContext.tsx
    ├── scene/
    │   ├── ScenePresets.ts
    │   ├── ProceduralArchitecture.tsx
    │   ├── HeroArchitecturalScene.tsx
    │   ├── PropertyInspectorScene.tsx
    │   └── SafeCanvas.tsx
    ├── components/
    │   ├── Navbar.tsx
    │   ├── HeroSection.tsx
    │   ├── PropertyCard3D.tsx
    │   ├── PropertyGrid.tsx
    │   ├── InspectorModal.tsx
    │   ├── ComparisonDrawer.tsx
    │   ├── RoiCalculator.tsx
    │   ├── LeadFormModal.tsx
    │   ├── CrmPipelineSection.tsx
    │   └── ToastNotification.tsx
    └── app/
        ├── globals.css
        ├── layout.tsx
        └── page.tsx
```

## Setup & Run

```bash
npm install
npm run dev
```
