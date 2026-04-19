interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
      <div className="glass-panel-strong relative w-full max-w-sm overflow-hidden rounded-[2rem] border border-[#0cff8a]/20 p-6 shadow-[0_30px_90px_rgba(0,255,134,0.22)] animate-fade-in-down">
        <div className="absolute inset-x-6 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#0cff8a] to-transparent opacity-70" />
        <div className="relative z-10 mb-5 text-center space-y-3">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#051007]/80 text-xl text-neon shadow-[0_0_30px_rgba(0,255,134,0.22)]">
            ☯
          </div>
          <h2 className="text-3xl font-semibold text-[#d7ffd6]">BINGO ACHIEVED</h2>
          <p className="text-sm leading-6 text-[#b8ffd4]">
            You cracked the grid. Keep playing to chase another line.
          </p>
        </div>
        <button
          onClick={onDismiss}
          className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#0eff70]/12 px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#e4ffde] ring-1 ring-[#0cff8a]/20 shadow-[0_0_40px_rgba(0,255,134,0.18)] transition hover:bg-[#0eff70]/18 active:translate-y-[1px]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
