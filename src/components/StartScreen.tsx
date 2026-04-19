import type { GameMode } from '../types';

interface StartScreenProps {
  onStart: (mode: GameMode) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex min-h-full flex-col items-center justify-center overflow-hidden px-4 py-10 text-muted">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(circle_at_top,rgba(0,255,134,0.22),transparent_40%)]" />
      <div className="relative z-10 w-full max-w-2xl space-y-8">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#7cff9d]/75">SYSTEM IDENT</p>
          <h1 className="text-5xl font-semibold uppercase tracking-[0.2em] text-neon">ENTER THE MATRIX</h1>
          <p className="mx-auto max-w-xl text-base leading-7 text-[#b5ffcc]/85">
            Choose your game mode and navigate the social network.
          </p>
        </div>

        <div className="glass-panel rounded-[2rem] border border-white/10 p-8 shadow-[0_30px_80px_rgba(0,255,134,0.12)]">
          <div className="grid gap-4">
            <div className="rounded-3xl bg-[#031107]/90 p-5 ring-1 ring-[#0cff8a]/10">
              <h2 className="text-lg font-semibold text-[#d1ffd5] mb-3">GAME MODES</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-[#a4ffa4]">CLASSIC BINGO</h3>
                  <p className="text-xs leading-5 text-[#7cff9d]/75">
                    Find people matching prompts, mark squares, get five in a row to win.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-[#a4ffa4]">CARD DECK SHUFFLE</h3>
                  <p className="text-xs leading-5 text-[#7cff9d]/75">
                    Draw random question cards for quick social interactions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => onStart('bingo')}
            className="relative z-10 inline-flex w-full items-center justify-center rounded-full bg-[#0eff70]/10 px-8 py-4 text-base font-semibold uppercase tracking-[0.2em] text-[#dcffd4] shadow-[0_0_40px_rgba(0,255,134,0.18)] ring-1 ring-[#0cff8a]/20 transition duration-200 hover:bg-[#0eff70]/15 active:translate-y-[1px]"
          >
            Classic Bingo
          </button>
          <button
            onClick={() => onStart('cardDeck')}
            className="relative z-10 inline-flex w-full items-center justify-center rounded-full bg-[#0eff70]/10 px-8 py-4 text-base font-semibold uppercase tracking-[0.2em] text-[#dcffd4] shadow-[0_0_40px_rgba(0,255,134,0.18)] ring-1 ring-[#0cff8a]/20 transition duration-200 hover:bg-[#0eff70]/15 active:translate-y-[1px]"
          >
            Card Deck Shuffle
          </button>
        </div>
      </div>
    </div>
  );
}
