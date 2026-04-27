# TaxStreem Interactive Product Demo - Implementation Plan (Updated)

This document outlines the architecture for building a full **UI Rebuild** of the TaxStreem interactive product demo, using React and Tailwind CSS. The prototype will use functional UI components and robust dummy data to create an authentic, original feel, complete with a guided product tour.

## Goal Description
The objective is to build a functional, front-end prototype of TaxStreem that mimics the live application flow outlined in `demo_spec.md`. It will include a guided tour system (dimmed background, highlighted elements, and tooltips) that walks the user through onboarding, bank connection, AI transaction classification, invoicing, and tax filing. The app will be built with Vite (React + TypeScript) and Tailwind CSS, and will be Vercel-deployable.

## Open Questions

> [!WARNING]
> Please review and confirm the following before I begin execution:
> 1. **Routing vs. Single Page State:** Given this is a 30-step demo flow, I plan to use **React Router** to manage different "pages" (e.g., `/dashboard`, `/transactions`, `/invoices`), and use a global `DemoTour` context to automatically navigate the user as they click "Next" in the coach-mark. Is this acceptable?
> 2. **Design Fidelity:** Building 30 complex screens from scratch is a large undertaking. I will prioritize the functional structure, premium Tailwind styling (modern typography, gradients, glassmorphism), and the demo flow. I will closely reference your screenshots, but minor pixel differences might exist compared to an image overlay.
> 3. **Coach-mark Library:** I recommend using a custom-built, lightweight `Coachmark` component rather than a heavy library to ensure it matches the premium TaxStreem branding perfectly.

## Proposed Changes

### 1. Project Initialization & Setup
- Initialize Vite (React + TypeScript).
- Install dependencies: `tailwindcss`, `react-router-dom`, `lucide-react` (for icons), `framer-motion` (for premium micro-animations), `clsx`, `tailwind-merge`.
- Set up global typography (e.g., Inter font) and custom color tokens based on the Brand Assets.

### 2. File Structure
```
/
├── public/
│   ├── assets/                 # Sample PDFs, dummy bank logos, etc.
│   └── brand/                  # Brand SVGs (Logo, Icon mark)
├── src/
│   ├── components/
│   │   ├── layout/             # Sidebar, Header, Page wrapper
│   │   ├── ui/                 # Reusable premium components (Buttons, Inputs, Cards, Badges)
│   │   └── tour/               # Global DemoProgressBar, Coachmark overlay, SpotlightMask
│   ├── pages/                  # Main views (Auth, Onboarding, Dashboard, Transactions, Invoices, Taxes)
│   ├── data/                   
│   │   ├── mockData.ts         # Comprehensive dummy data sets
│   │   └── demoFlow.ts         # The sequence of 30 steps mapping to DOM IDs and routes
│   ├── context/
│   │   ├── DataContext.tsx     # Provides dummy data to the app
│   │   └── TourContext.tsx     # Manages current step, next/prev logic
│   ├── App.tsx
│   ├── index.css               # Global CSS & Tailwind
│   └── main.tsx
```

### 3. Comprehensive Mock Data (`mockData.ts`)
As requested, we will establish realistic data models:
- **`banks`**: Dummy accounts (e.g., GTBank, Kuda) with balances and connection states.
- **`transactions`**: A ledger of ~15 transactions with `amount`, `type`, `vatStatus`, `whtStatus`, `confidenceScore`, and detailed AI explanations. Includes the specific duplicated transactions for the resolution flow.
- **`invoices`**: 
  - Vendor Invoices (with flagged errors like missing TIN/Bank details).
  - Customer Invoices (line items: Dell Inspiron, Braille Device) used for the AI analysis step.
- **`taxes`**: Unfiled VAT/WHT schedules with specific deadlines and amounts.
- **`documents`**: Dummy PDF links for bank statements and manual uploads.

### 4. Interactive Tour System (`demoFlow.ts` & `tour/`)
The guided tour will operate by targeting specific DOM IDs.
- **`demoFlow.ts`**: An array of 30 steps. Example:
  ```typescript
  {
    step: 8,
    targetId: 'ledger-row-1',
    route: '/transactions',
    narration: 'Every transaction from the bank feed is tagged...',
    tooltipPosition: 'bottom'
  }
  ```
- **`TourContext`**: When a user clicks "Next" on the coach-mark, the context increments the step, checking if a route change is needed. If the element `targetId` is found, the `SpotlightMask` dims the screen and cuts a hole over that element's bounding client rect.

### 5. Step-by-Step UI Build
We will build the essential screens matching the spec:
1. **Auth & Onboarding** (Screens 1-2)
2. **Integrations & Mono Flow** (Screens 3-6)
3. **Dashboard** (Screen 7)
4. **Transactions Ledger & Modals** (Screens 8-13)
5. **Invoices Pipeline & AI Analysis** (Screens 14-25)
6. **Taxes & AI Assistant** (Screens 26-30)

## Verification Plan

### Automated/Build Verification
- Verify the Vite build completes successfully (`npm run build`).

### Manual Verification
- Walk through the prototype start-to-finish to ensure the step-progress bar updates (1/30 to 30/30).
- Confirm the `SpotlightMask` accurately highlights elements regardless of viewport size.
- Validate that the dummy data populates realistically across the dashboard, ledger, and invoice tables.
- Test responsive layout on standard desktop dimensions.
