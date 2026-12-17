---
name: "MetaBuddy — Neobrutalismo Suave"
description: "Friendly, vibrant soft-brutalist design system unifying mobile and web goal-tracking experiences around an expressive sticker mascot partner."
---

## Overview

MetaBuddy transforms personal expense and budget-goal tracking into a motivating daily partnership. Inspired by **Soft Brutalism (Neobrutalismo Suave)**, it pairs high-energy color blocks, crisp charcoal borders, and tactile offset shadows with generous rounded corners and an expressive sticker mascot. The result feels approachable, memorable, and upbeat—never cold like a spreadsheet or harsh like classic brutalism.

## Colors

The palette is intentionally restrained to two signature hues on a warm off-white canvas (`surface-canvas`) and crisp white cards (`surface`): **Sunny Yellow** (`primary`) for the mascot partner and active navigation, paired with its complementary **Electric Indigo** (`accent`) for primary CTAs, progress bars, and key actions. Supporting containers (`secondary`, `tertiary`, `sky`) use soft tints of those same two hues and warm neutrals—eliminating rainbow clutter while keeping high-contrast charcoal ink (`on-surface`).

```yaml
colors:
  primary: "#FDE047"
  on-primary: "#1A1A1A"
  secondary: "#EEF0FF"
  on-secondary: "#1A1A1A"
  tertiary: "#FEF9C3"
  on-tertiary: "#1A1A1A"
  accent: "#4F46E5"
  on-accent: "#FFFFFF"
  sky: "#F3F1EC"
  on-sky: "#1A1A1A"
  surface: "#FFFFFF"
  on-surface: "#1A1A1A"
  surface-canvas: "#F8F7F4"
  on-surface-muted: "#525252"
  border-ink: "#1A1A1A"
  success: "#047857"
  on-success: "#FFFFFF"
  error: "#DC2626"
  on-error: "#FFFFFF"
  warning: "#FEF3C7"
  on-warning: "#1A1A1A"
  dark:
    surface: "#1E1E24"
    on-surface: "#F4F4F5"
    surface-canvas: "#141418"
    on-surface-muted: "#A1A1AA"
    secondary: "#27273A"
    on-secondary: "#E0E7FF"
    tertiary: "#2B281A"
    on-tertiary: "#FEF08A"
    sky: "#26262C"
    on-sky: "#F4F4F5"
    border-ink: "#3F3F46"
```

## Typography

**Space Grotesk** gives headings, metrics, and currency totals an unmistakable geometric punch, while **DM Sans** keeps form labels, transaction rows, and partner tips crisp and legible at small sizes. All currency values and percentages use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Mobile uses a single-column fluid layout (`max-w-md` centered, `20px` horizontal padding) with a fixed bottom navigation bar. Web uses a structured desktop shell (`max-w-6xl` centered, `32px` padding) with a persistent top navigation bar so mobile and web share identical mental models and terminology. Spacing follows a strict `4px` / `8px` grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **crisp `2px` charcoal borders (`#1A1A1A`)** paired with **solid offset shadows** (`shadow-[4px_4px_0_#1A1A1A]` for primary cards and CTAs, `shadow-[3px_3px_0_#1A1A1A]` for badges and list rows, `shadow-[2px_2px_0_#1A1A1A]` for active nav pills). Never use blurred drop shadows or glassmorphism (`backdrop-blur`).

## Shapes

All containers, buttons, inputs, and badges use friendly rounded corners so the bold outlines feel approachable rather than severe: `rounded-2xl` (`16px`) for cards and CTAs, `rounded-xl` (`12px`) for inputs, icon badges, and inner metric tiles, and `rounded-full` for progress tracks.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactive controls respond immediately with a tactile press-down (`translate-x-0.5 translate-y-0.5`) that closes the offset shadow. No decorative looping animations.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, plain-spoken, and partner-like in Brazilian Portuguese (*"Tudo sob controle!"*, *"Atenção em Compras e Lazer — passaram do teto."*). Never scolding or robotic.
- **Numbers & dates:** Brazilian Real (`R$ 1.712,66` or `R$ 274,35`) with comma decimals and `tabular-nums`. Dates in short Portuguese format (`08 dez.`, `Terça · 08 Dez`).
- **Action labels:** Clear verb phrases (`Registrar um gasto`, `Salvar gasto`, `Criar e selecionar meta`, `Salvar limite`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do:** Pair every primary card and CTA with `border-2 border-border-ink` and an offset solid shadow.
- **Do:** Include the sticker mascot in the partner card on home/summary views with contextual feedback.
- **Don't:** Use `backdrop-blur`, blurred drop shadows, or generic Tailwind color classes.
- **Don't:** Use pure `#000000` borders; always use `border-border-ink` (`#1A1A1A`).
