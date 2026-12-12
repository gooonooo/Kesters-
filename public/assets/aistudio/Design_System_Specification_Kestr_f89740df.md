# Design System Specification: Kestrel CRM

## Overview
Kestrel CRM (getkestrelcrm.com) is an enterprise-grade, frontend-first CRM built around Bring Your Own Storage (BYOS) and Bring Your Own Key (BYOK) architecture that users pay for once—1 to 4 years upfront with zero auto-renew traps. The aesthetic embodies "Tactile Sovereignty"—balancing executive authority, high-density data legibility, and clear software permanence.

**Key Design Characteristics:**
- **Executive Restraint:** Generous off-white canvas (`#FAFAFA`) paired with crisp white elevated surfaces (`#FFFFFF`) to keep complex CRM data breathable.
- **High-Intent Color Blocking:** Deep Royal Aubergine (`#180C2E`) reserved for high-impact hero, banner, and dark UI moments, contrasted against Royal Violet (`#6D28D9`) action triggers.
- **Cryptographic & Ownership Trust:** Mint Emerald (`#10B981`) strictly reserved for verified data ownership, active BYOS cloud connections, and non-recurring pricing guarantees.

---

## Color Palette

### Primary & Brand Surfaces

| Token Name | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Royal Violet** | `#6D28D9` | Primary brand color, solid CTA fills, active tabs, and interactive focus rings. |
| **Violet Hover** | `#5B21B6` | Hover and pressed state for primary Royal Violet buttons. |
| **Electric Highlight** | `#7C3AED` | Subtle accents, gradient stops, and icon highlights on dark surfaces. |
| **Deep Aubergine** | `#180C2E` | Dark contrast canvas for Hero banners, dark mode toggles, and footer/CTA blocks. |
| **Lavender Mist** | `#F5F3FF` | Soft tint background for highlighted pricing cards, active pills, and callout boxes. |
| **Soft Violet Border** | `#DDD6FE` | Structural accent border for active containers and soft-filled pills. |

### Trust & Semantic Accents

| Token Name | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Mint Emerald** | `#10B981` | Active BYOS cloud connections, "Pay Once", and "Zero Auto-Renew" trust badges. |
| **Emerald Soft Tint** | `#ECFDF5` | Background fill for verified status pills and security badges. |
| **Emerald Border** | `#A7F3D0` | Subtle border framing emerald status indicators. |

### Neutral Surfaces & Text

| Token Name | Hex | Role & Usage |
| :--- | :--- | :--- |
| **Canvas Off-White** | `#FAFAFA` | Primary page background across light-mode screens. |
| **Pure Surface** | `#FFFFFF` | Elevated cards, modals, input fields, and sticky navigation bars. |
| **Hairline Border** | `#E4E4E7` | Standard `1px` crisp structural dividers and card outlines. |
| **Ink Primary** | `#09090B` | High-contrast headings, titles, and primary metric values. |
| **Ink Body** | `#3F3F46` | Primary body copy, descriptions, and table cell text. |
| **Ink Muted** | `#71717A` | Secondary captions, placeholders, helper text, and inactive tab labels. |

---

## Typography

- **Primary Display & UI Font:** `Plus Jakarta Sans` (Fallback: `Inter`, sans-serif)
- **Technical & Data Monospace Font:** `JetBrains Mono` (Fallback: monospace)

### Type Scale

| Role | Font Family | Size | Weight | Tracking / Line Height |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | Plus Jakarta Sans | `48px – 56px` | `800` (ExtraBold) | `-0.03em` / `1.1` |
| **Section Heading (H2)** | Plus Jakarta Sans | `32px – 36px` | `700` (Bold) | `-0.02em` / `1.2` |
| **Card Title (H3)** | Plus Jakarta Sans | `20px` | `600` (SemiBold) | `-0.01em` / `1.3` |
| **Body Copy** | Plus Jakarta Sans | `16px` | `400` (Regular) | `0em` / `1.6` |
| **UI Control / Label** | Plus Jakarta Sans | `14px` | `500–600` | `0em` / `1.4` |
| **Monospace Metadata** | JetBrains Mono | `13px` | `500` (Medium) | `0em` / `1.4` |

*Usage Rule:* Always render `.env`-driven pricing figures (`$39 / 1 year`, `$79 / 2 years`, `$9 / 30 days`), storage directory paths (`Google Drive / AppFolder`), and BYOK key status badges in `JetBrains Mono`.

---

## Elevation, Shadows & Borders

- **Standard Card Elevation:** `background: #FFFFFF`, `border: 1px solid #E4E4E7`, `box-shadow: 0 1px 3px rgba(9, 9, 11, 0.04), 0 1px 2px rgba(9, 9, 11, 0.02)`.
- **Highlighted / Popular Card Elevation:** `background: #FFFFFF`, `border: 2px solid #6D28D9`, `box-shadow: 0 12px 24px -6px rgba(109, 40, 217, 0.12)`.
- **Primary CTA Glow:** `box-shadow: 0 4px 14px 0 rgba(109, 40, 217, 0.25)`.
- **Sticky Navigation Glass:** `background: rgba(255, 255, 255, 0.88)`, `backdrop-filter: blur(12px)`, `border-bottom: 1px solid #E4E4E7`.

---

## Shape & Spacing Tokens

- **Container Max Width:** `1280px` (`max-w-7xl`) with `16px` mobile / `32px` desktop horizontal padding.
- **Border Radius Scale:**
  - **Cards & Modals:** `16px` (`rounded-2xl`)
  - **Buttons & Inputs:** `10px` (`rounded-xl`)
  - **Segmented Toggles & Inner Tabs:** `8px` (`rounded-lg`)
  - **Status Badges & Pills:** `9999px` (`rounded-full`)
- **Touch Targets:** All interactive buttons, mobile drawer triggers, and form inputs maintain a minimum height of `44px`.

---

## Component Architecture & Interactive States

### 1. Button System
- **Primary CTA:** `#6D28D9` fill, `#FFFFFF` `600` weight text, transitions to `#5B21B6` on hover with subtle elevation lift.
- **Secondary CTA:** `#FFFFFF` fill, `1px solid #E4E4E7` border, `#09090B` text; transitions to `#F5F3FF` fill and `#DDD6FE` border on hover.
- **Soft Violet Action:** `#F5F3FF` fill, `1px solid #DDD6FE` border, `#6D28D9` text (used for secondary card actions like "Claim Multi-Year Pass").
- **Disabled State:** `opacity: 0.5`, `cursor: not-allowed`, shadow removed.

### 2. Form Controls & Segmented Toggles
- **Inputs:** `#FFFFFF` background, `1px solid #E4E4E7`, `10px` radius. Focus state applies `border-color: #6D28D9` and a `3px` `#F5F3FF` outer focus ring.
- **Mode Switcher Pill Toggle:** `#F4F4F5` track container (`4px` padding) with an active `#6D28D9` pill (`#FFFFFF` text) and inactive `#71717A` text for switching between **Simple Mode** and **Complete Mode**.

### 3. Signature CRM Cards
- **BYOS Connector Card:** `1px solid #E4E4E7` card housing provider icon, storage path in `JetBrains Mono`, and an `#ECFDF5` emerald pill badge (`Connected · 100% Owned`).
- **Pricing Cards:** Clear visual hierarchy separating the `30-Day Pass` banner/card from the `1–4 Year Multi-Year Passes` (`Starter 1-Year`, `Small Team 2-Year — Most Popular`, `Growing Company 3-Year`, `Enterprise 4-Year`), utilizing `#6D28D9` top badges on featured tiers and `.env` dynamic price bindings.

---

## Voice & Content Strategy
- **Direct & Anti-Trap:** Copy emphasizes clarity, ownership, and zero recurring billing anxiety ("Pay Once for 1–4 Years", "Zero Auto-Renew Traps", "Stored Locally in Your Browser").
- **Scannable Hierarchy:** Pair concise `Plus Jakarta Sans` headlines with structured feature checklists and `JetBrains Mono` technical proof points.
