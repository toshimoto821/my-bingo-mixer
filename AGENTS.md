# Agent Instructions for Bingo Mixer

## Project Overview

**Bingo Mixer** is a social bingo game for in-person mixers where players find people matching questions and try to get 5 in a row. Built with React 19, TypeScript, Tailwind CSS v4, and Vite.

See [README.md](README.md) for project details and [workshop/GUIDE.md](workshop/GUIDE.md) for comprehensive learning materials.

---

## Essential Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server (hot reload on save) |
| `npm run build` | Production build to `dist/` |
| `npm run lint` | ESLint code quality checks |
| `npm run test` | Run Vitest suite (all tests in `src/**/*.test.ts`) |

---

## Architecture & Key Files

### Game Logic Layer
- **[src/utils/bingoLogic.ts](src/utils/bingoLogic.ts)** - Pure functions for board generation, square toggling, bingo detection
- **[src/types/index.ts](src/types/index.ts)** - Core domain types: `BingoSquareData`, `BingoLine`, `GameState`
- **[src/utils/bingoLogic.test.ts](src/utils/bingoLogic.test.ts)** - 41 comprehensive unit tests (well-tested foundation)

### State Management
- **[src/hooks/useBingoGame.ts](src/hooks/useBingoGame.ts)** - Custom hook managing game state, localStorage persistence, and game lifecycle
- Uses browser `localStorage` with version key for state persistence

### Components (React)
- **[src/components/StartScreen.tsx](src/components/StartScreen.tsx)** - Initial game setup screen
- **[src/components/GameScreen.tsx](src/components/GameScreen.tsx)** - Main game board interface
- **[src/components/BingoBoard.tsx](src/components/BingoBoard.tsx)** - 5×5 grid renderer
- **[src/components/BingoSquare.tsx](src/components/BingoSquare.tsx)** - Individual square component
- **[src/components/BingoModal.tsx](src/components/BingoModal.tsx)** - Victory modal

### Quiz Data
- **[src/data/questions.ts](src/data/questions.ts)** - 25 questions array + FREE_SPACE constant
- Format: Simple string array with motivational/mixer-friendly questions

---

## Architecture Patterns

### Data Flow
1. `useBingoGame` hook maintains all game state
2. Components receive state via props (no Redux/Context API)
3. Event handlers call hook methods (`startGame`, `handleSquareClick`, `resetGame`)
4. Pure utility functions in `bingoLogic.ts` handle board logic (easy to test)

### Key Design Decisions
- **Bingo detection**: 5 in a row (rows, columns, diagonals, corners all valid)
- **FREE_SPACE**: Center square (index 12) always marked, doesn't count toward bingo
- **State persistence**: Full game state saved to localStorage with version checking
- **Styling**: Tailwind CSS v4 with CSS-first configuration (see [.github/instructions/tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md))

---

## Development Conventions

### TypeScript
- Strict type checking enabled
- Export interfaces for component props (e.g., `GameScreenProps`)
- Use type guards with `typeof`, avoid `any`

### React/Components
- Functional components only (no class components)
- Use custom hooks for stateful logic
- Props drilling is acceptable (no Context API in this project)

### Styling
- **Tailwind CSS v4** - utility-first approach
- No CSS files needed; import `src/index.css` for Tailwind setup
- See [.github/instructions/frontend-design.instructions.md](.github/instructions/frontend-design.instructions.md) for design best practices

### Testing
- **Vitest** for unit tests (React Testing Library optional for component tests)
- Test files: `*.test.ts` colocated with source
- Focus on game logic (`bingoLogic.test.ts` is comprehensive reference)

---

## Common Tasks

### Adding Quiz Questions
1. Open [src/data/questions.ts](src/data/questions.ts)
2. Add strings to the `questions` array
3. Board generation automatically shuffles and selects 24 + FREE_SPACE

### Extending Game Logic
1. Add pure functions to [src/utils/bingoLogic.ts](src/utils/bingoLogic.ts)
2. Add tests to [src/utils/bingoLogic.test.ts](src/utils/bingoLogic.test.ts) (see existing test patterns)
3. Export from `utils` and use in `useBingoGame`

### Styling Changes
1. Modify JSX className attributes with Tailwind utilities
2. No custom CSS files needed (Tailwind v4 handles all styling)
3. Reference [tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md) for v4-specific features

### Component Addition
1. Create in `src/components/ComponentName.tsx`
2. Export as named export
3. Use TypeScript interfaces for props
4. Import in parent component

---

## Useful Links

- [Workshop Guide](workshop/GUIDE.md) - Complete learning path
- [Contributing Guidelines](CONTRIBUTING.md)
- [Tailwind CSS v4 Instructions](.github/instructions/tailwind-4.instructions.md)
- [Frontend Design Best Practices](.github/instructions/frontend-design.instructions.md)

---

## Environment & Dependencies

- **Node.js**: v22+ required
- **Package Manager**: npm (lockfile: package-lock.json)
- **Dev Container**: `.devcontainer/devcontainer.json` configured for GitHub Codespaces

### Key Dependencies
- `react@19`, `react-dom@19` - UI framework
- `tailwindcss@4.1`, `@tailwindcss/vite@4.1` - Styling
- `typescript@5.9` - Type checking
- `vite@8` - Build tool
- `vitest@4` - Test runner
- `eslint@9` - Code quality

