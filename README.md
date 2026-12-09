# BindaasBuddy — Companion & Activity Partner Marketplace

> **Client Prototype** | Modern, responsive frontend prototype built for client review and demonstration.

---

## 1. Project Overview

BindaasBuddy helps users discover verified companions, explore city activities, meet new people, and enjoy curated experiences around their city (starting with Jaipur, Rajasthan).

This repository contains the **frontend-only prototype** designed to showcase brand identity, layout aesthetics, user interactions, and responsive design for client sign-off.

---

## 2. Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server Components by default)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via `next/font/google`
- **Utilities**: `clsx`, `tailwind-merge`

---

## 3. Getting Started

### Prerequisites

- Node.js `18.17+` or `20+` (tested on Node.js `22.x`)
- npm `10+`

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run start
```

### Linting & Type Checking

```bash
npm run lint
npx tsc --noEmit
```

---

## 4. Architecture & Key Features

- **Sticky Navbar**: Responsive brand header with smooth mobile drawer, accessible dropdown indicators, and action triggers.
- **Hero & Floating Search**: Warm Jaipur-inspired hero imagery paired with a multi-filter search widget (City, Activity, Buddy Type) constructing query parameters.
- **Trust Highlights**: 4 community trust messaging points with bespoke icons.
- **Experience Grid**: High-contrast, responsive cards for Cafe & Hangout, City Exploration, Fun & Games, and Adventure.
- **Buddy Profiles & Favorite Toggle**: Real-time favorite heart toggle with demonstration profiles, ratings, and interests tags.
- **Become a Buddy CTA**: Custom branded call-to-action card encouraging community participation.
- **Design System Reference**: See [`docs/DESIGN.md`](./docs/DESIGN.md) for full tokens and visual guidelines.

