# BindaasBuddy — Design System & Guidelines

This document outlines the visual identity, brand guidelines, and design tokens for the BindaasBuddy companion and activity partner marketplace.

---

## 1. Brand Personality & Values

- **Personality**: Warm, Friendly, Energetic, Modern, Premium, Trustworthy, Approachable, Social.
- **Core Values**: Trust & Safety, Genuine Human Connections, Local Discovery, Community, Convenience.
- **Inspiration**: Heritage & culture of Jaipur, Rajasthan blended with modern urban youth lifestyle.

---

## 2. Color Palette

### Primary Brand Color
- **Primary Orange**: `#F97316` (Tailwind `orange-500`)
- **Primary Orange Dark / Hover**: `#EA580C` (Tailwind `orange-600`)
- **Primary Orange Light**: `#FFF7ED` (Tailwind `orange-50`)
- **Usage**: Primary CTA buttons, key highlight accents, active states, and subtle badges. Never used excessively as overwhelming full-bleed backgrounds.

### Neutrals & Backgrounds
- **Page Canvas**: `#FAF8F5` / `#FAFAF8` (Warm off-white)
- **Navbar / Header**: `#FFFDFB` (95% opacity with `backdrop-blur-md`)
- **Card Backgrounds**: `#FFFFFF` (Clean, crisp white)
- **Dark Neutral (Headings & Text)**: `#0F172A` / `#1F2937`
- **Muted Text**: `#6B7280` / `#4B5563`
- **Footer Dark**: `#1E1E1E` (Warm charcoal)

---

## 3. Typography Scale

Optimized with `next/font/google` using **Plus Jakarta Sans** for modern readability, warm geometric curves, and zero layout shift.

| Level | Size | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title** | 3rem - 3.75rem (48px - 60px) | 900 (Black) | 1.12 | Main Hero statement |
| **Section Heading** | 1.875rem (30px) | 800 (Extra Bold) | 1.2 | "Explore Experiences", "Meet Your Next Buddy" |
| **Card Title** | 1rem - 1.125rem (16px - 18px) | 700 (Bold) | 1.3 | Experience & Buddy card names |
| **Body / Subhead** | 1.125rem (18px) | 400 (Regular) | 1.6 | Hero subheadline |
| **Muted / Meta** | 0.75rem - 0.875rem (12px - 14px) | 500 (Medium) | 1.4 | Badges, tags, reviews, captions |

---

## 4. Spacing, Radii & Elevation

### Spacing System
- Standard 8pt spacing grid (`p-2`, `p-4`, `p-6`, `p-8`, `p-12`, `p-16`).
- Section vertical rhythm: `py-12 sm:py-16`.

### Border Radius
- Cards: `rounded-3xl` (`1.5rem / 24px`)
- Buttons & Pills: `rounded-full` or `rounded-2xl` (`1rem`)
- Inputs & Micro badges: `rounded-xl` (`0.75rem`)

### Shadows & Elevation
- **Soft card**: `0 2px 12px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02)`
- **Hover card**: `0 16px 36px -8px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.04)`
- **Floating Search Bar**: `0 10px 30px -5px rgba(249, 115, 22, 0.1), 0 4px 16px -2px rgba(0, 0, 0, 0.04)`

---

## 5. Imagery & Photography Guidelines

1. **Authenticity**: Depict real smiles, natural social camaraderie, local exploration, and warm lighting.
2. **Heritage Accent**: Heritage backdrops (e.g. Hawa Mahal, Amer Fort, Jaipur pink sandstone) establish strong regional roots.
3. **High Contrast Overlays**: Gradient scrims (`from-black/85 via-black/30 to-transparent`) are applied behind text on image cards to guarantee WCAG AA contrast.
4. **Responsive Optimization**: Use Next.js `next/image` with `sizes`, `priority` on hero, and CDN optimization.

