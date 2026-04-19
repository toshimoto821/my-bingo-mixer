interface StartScreenProps {
  onStart: () => void;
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
            Navigate the room, mark matches, and secure your line.
          </p>
        </div>

        <div className="glass-panel rounded-[2rem] border border-white/10 p-8 shadow-[0_30px_80px_rgba(0,255,134,0.12)]">
          <div className="grid gap-4">
            <div className="rounded-3xl bg-[#031107]/90 p-5 ring-1 ring-[#0cff8a]/10">
              <h2 className="text-lg font-semibold text-[#d1ffd5] mb-3">MISSION BRIEF</h2>
              <ul className="space-y-2 text-sm leading-6 text-[#a4ffa4]">
                <li>• Find people who match each prompt</li>
                <li>• Tap a square when you confirm a match</li>
                <li>• Lock five in a row to win</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-[#031107]/90 p-5 ring-1 ring-[#0cff8a]/10">
              <p className="text-sm uppercase tracking-[0.28em] text-[#7cff9d]/75">READY</p>
              <p className="mt-3 text-sm leading-6 text-[#cffff2]">
                This board is your console. Every marked square is a trace of progress.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="relative z-10 inline-flex w-full items-center justify-center rounded-full bg-[#0eff70]/10 px-8 py-4 text-base font-semibold uppercase tracking-[0.2em] text-[#dcffd4] shadow-[0_0_40px_rgba(0,255,134,0.18)] ring-1 ring-[#0cff8a]/20 transition duration-200 hover:bg-[#0eff70]/15 active:translate-y-[1px]"
        >
          Start Game
        </button>
      </div>
    </div>
  );
}
