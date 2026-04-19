import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'relative flex items-center justify-center rounded-[1.75rem] border border-white/10 p-3 text-center transition-all duration-150 select-none min-h-[70px] text-[0.76rem] leading-tight';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bg-[#082913] border-[#89ffb2] text-[#ecffdd] shadow-[0_0_30px_rgba(0,255,134,0.25)]'
      : 'bg-[#071207] border-[#1b6b31] text-[#b8ffbf] shadow-[inset_0_0_20px_rgba(0,255,134,0.08)]'
    : 'bg-[#060b05] text-[#a4ffb0] hover:bg-[#0d1c0b] active:bg-[#0f2a0c]';

  const freeSpaceClasses = square.isFreeSpace ? 'font-semibold uppercase tracking-[0.08em] text-[#d0ffcf]' : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="break-words hyphens-auto">{square.text}</span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="absolute top-2 right-2 text-[#7cff8f] text-xs tracking-[0.16em]">✓</span>
      )}
    </button>
  );
}
