import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="flex min-h-full flex-col text-muted matrix-glow">
      <header className="flex items-center justify-between gap-4 border-b border-[#0cff8a]/15 bg-[#050a05]/90 px-4 py-4 backdrop-blur-xl">
        <button
          onClick={onReset}
          className="rounded-full border border-[#0cff8a]/18 bg-[#041005]/85 px-4 py-2 text-sm uppercase tracking-[0.2em] text-[#a4ffb5] shadow-[0_0_20px_rgba(0,255,134,0.1)] hover:bg-[#0e260e]/90"
        >
          ← RESTART
        </button>

        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#7cff9d]/70">BINGO MIXER</p>
          <h1 className="text-xl font-semibold text-[#ddffd9]">Matrix Board</h1>
        </div>

        <div className="w-20"></div>
      </header>

      <div className="mx-auto w-full max-w-4xl px-4 py-5">
        <div className="rounded-3xl border border-[#0cff8a]/10 bg-[#061007]/85 p-4 text-sm text-[#b8ffbd] shadow-[0_20px_80px_rgba(0,255,134,0.1)]">
          <p className="tracking-[0.18em] text-[#8eff9d]/80">STATUS</p>
          <p className="mt-2 leading-6">
            Tap each square when the match is confirmed. The center is your free space, already active.
          </p>
        </div>
      </div>

      {hasBingo && (
        <div className="mx-auto w-full max-w-4xl px-4">
          <div className="rounded-3xl border border-[#0cff8a]/15 bg-[#06220b]/90 px-4 py-3 text-sm font-semibold text-[#c8ffd4] shadow-[0_0_40px_rgba(0,255,134,0.12)]">
            🎉 MATRIX BINGO LOCKED — 5 IN A ROW
          </div>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center px-4 pb-8 pt-6">
        <div className="glass-panel w-full max-w-3xl p-5">
          <BingoBoard board={board} winningSquareIds={winningSquareIds} onSquareClick={onSquareClick} />
        </div>
      </div>
    </div>
  );
}
