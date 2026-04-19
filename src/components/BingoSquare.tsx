import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'group relative flex items-center justify-center rounded-[1.75rem] border border-white/10 px-4 py-5 text-center transition duration-200 ease-out select-none min-h-[78px] text-[0.82rem] leading-6';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bg-[radial-gradient(circle_at_top,_rgba(0,255,134,0.18),_rgba(7,17,9,0.9))] border-[#7cff9d] text-[#f3ffea] shadow-[0_0_30px_rgba(0,255,134,0.22)]'
      : 'bg-[#09150b] border-[#1d7a40] text-[#c9ffd2] shadow-[inset_0_0_18px_rgba(0,255,134,0.08)]'
    : 'bg-[#050f07] border-[#183a23] text-[#9fffa8] shadow-[inset_0_0_0_rgba(0,0,0,0)] hover:border-[#62ff8d] hover:bg-[#0d2713] active:bg-[#112d15]';

  const freeSpaceClasses = square.isFreeSpace
    ? 'bg-[#0f3f1f] border-[#5effa7] text-[#e5ffdf] shadow-[0_0_18px_rgba(0,255,134,0.14)] uppercase tracking-[0.08em] font-semibold'
    : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="break-words whitespace-normal text-sm leading-6">{square.text}</span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="absolute top-3 right-3 text-[#7cff8f] text-xs font-semibold tracking-[0.18em]">✓</span>
      )}
    </button>
  );
}
