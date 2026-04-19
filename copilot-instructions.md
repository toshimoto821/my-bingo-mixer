# Copilot Instructions for Bingo Mixer

## Purpose
This file tells the Copilot agent how to approach UI work in this repository when the goal is a design-first frontend update.

## Design Philosophy
- Treat the project as a stylistic experience, not just a component rewrite.
- Use strong, cohesive visual themes. For this redesign, commit fully to a Matrix-inspired palette and atmosphere.
- Avoid generic "AI slop" drabness: do not use default hues, weak gradients, or system-style UI.
- Prioritize dramatic typography, neon glow, glassy surfaces, and a moody dark environment.
- Keep motion purposeful: one or two high-impact animations are better than many small effects.

## Tailwind v4 Style Rules
- Use `@theme` tokens in `src/index.css` for colors and shared design values.
- Prefer Tailwind utility classes for layout and spacing, but use custom CSS for the theme layer and animations.
- Use CSS variables and `@theme inline` patterns where needed for runtime colors.
- Do not introduce a new styling system or heavy library. Stick with existing Tailwind and CSS.

## Matrix Redesign Guidance
- Global background should be deep black/green with subtle code-rain or grid texture.
- Use neon green as the accent color, with muted mint and pale text for readability.
- Panels should feel like glass or terminal surfaces with blur, soft borders, and glow edges.
- Use a monospace or tech-style display font for headings and status text.
- Highlight interactive squares with luminous borders and marked/winning states with stronger green glow.
- The modal should feel like a terminal overlay, not a plain dialog.

## Files to Update
- `src/index.css` — global theme tokens, background, motion helpers
- `src/App.tsx` — root layout and overlay context
- `src/components/StartScreen.tsx` — landing screen and onboarding copy
- `src/components/GameScreen.tsx` — game layout, header, and status panels
- `src/components/BingoBoard.tsx` — board container styling
- `src/components/BingoSquare.tsx` — square states, hover, win styling
- `src/components/BingoModal.tsx` — victory overlay design

## Behavior Expectations
- Preserve existing game logic and data flow.
- Keep the app accessible and readable on desktop/mobile.
- Use existing state hooks and props; do not refactor functionality unless required by the design.
- Validate changes with editor diagnostics and `npm run lint`.

## Example prompt style
- "Redesign the Bingo Mixer app as a Matrix-themed dark terminal experience with neon green glow, glass panels, and a cinematic board layout."
- "Keep the logic intact and use Tailwind v4 + CSS animations for the new design."
- "Focus on visual atmosphere, high-contrast typography, and a polished dark UI."
