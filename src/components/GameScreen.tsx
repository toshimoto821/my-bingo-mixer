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
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0cff8a]/15 bg-[#050b05]/92 px-4 py-4 backdrop-blur-xl">
        <button
          onClick={onReset}
          className="rounded-full border border-[#0cff8a]/18 bg-[#041005]/90 px-4 py-2 text-sm uppercase tracking-[0.22em] text-[#a4ffb5] shadow-[0_0_20px_rgba(0,255,134,0.12)] transition duration-200 hover:bg-[#0e260e]/95"
        >
          ← RESTART
        </button>

        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.42em] text-[#7cff9d]/70">BINGO MIXER</p>
          <h1 className="text-2xl font-semibold tracking-[0.08em] text-[#ddffd9] sm:text-3xl">Matrix Board</h1>
        </div>

        <div className="w-24 sm:w-28" />
      </header>

      <div className="mx-auto w-full max-w-4xl px-4 py-6 space-y-6">
        <div className="rounded-[2rem] border border-[#0cff8a]/10 bg-[#061007]/90 p-5 text-sm text-[#b8ffbd] shadow-[0_24px_80px_rgba(0,255,134,0.12)]">
          <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[#8eff9d]/80">STATUS</p>
          <p className="mt-3 leading-7 text-[#dcffd6]/90">
            Tap each square when a match is confirmed. The center is your free space and starts active.
          </p>
        </div>

        {hasBingo && (
          <div className="rounded-[1.75rem] border border-[#0cff8a]/15 bg-[#06220b]/92 px-4 py-3 text-sm font-semibold text-[#c8ffd4] shadow-[0_0_40px_rgba(0,255,134,0.14)]">
            🎉 MATRIX BINGO LOCKED — 5 IN A ROW
          </div>
        )}

        <div className="flex-1 flex items-center justify-center px-0 pb-8 pt-2">
          <div className="glass-panel board-shell w-full max-w-[860px] p-5 sm:p-6">
            <BingoBoard board={board} winningSquareIds={winningSquareIds} onSquareClick={onSquareClick} />
          </div>
        </div>
      </div>
    </div>
  );
}
