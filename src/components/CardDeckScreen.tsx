import { useState } from 'react';

interface CardDeckScreenProps {
  onBack: () => void;
}

const questions = [
  "has chosen the red pill",
  "knows what a Nebuchadnezzar is",
  "has seen The Matrix more than twice",
  "can quote \"There is no spoon\"",
  "has a favorite Matrix character",
  "wants to learn martial arts",
  "feels like they are in a simulation sometimes",
  "can name all three original Matrix movies",
  "would take the red pill over the blue pill",
  "thinks Neo is the One",
  "has a favorite hacker alias",
  "has used a computer terminal for fun",
  "can explain what the Matrix is in one sentence",
  "believes machines will take over eventually",
  "has a favorite sci-fi action movie",
  "would choose a sentient program as an ally",
  "has run from an imaginary Agent",
  "wants to learn bullet time photography",
  "can describe what deja vu feels like",
  "has a favorite action movie fight scene",
  "likes green code visuals",
  "would join Morpheus's crew",
  "has a favorite cyberpunk story",
  "has imagined taking the blue pill",
];

export function CardDeckScreen({ onBack }: CardDeckScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);

  const drawCard = () => {
    setIsRevealing(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * questions.length);
      setCurrentQuestion(questions[randomIndex]);
      setIsRevealing(false);
    }, 300);
  };

  return (
    <div className="relative flex min-h-full flex-col items-center justify-center overflow-hidden px-4 py-10 text-muted">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(circle_at_top,rgba(0,255,134,0.22),transparent_40%)]" />
      <div className="relative z-10 w-full max-w-2xl space-y-8">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#7cff9d]/75">CARD DECK SHUFFLE</p>
          <h1 className="text-4xl font-semibold uppercase tracking-[0.2em] text-neon">DRAW A CARD</h1>
          <p className="mx-auto max-w-xl text-base leading-7 text-[#b5ffcc]/85">
            Tap to reveal a random question and find someone who matches.
          </p>
        </div>

        <div className="flex justify-center">
          <div
            className={`glass-panel rounded-[2rem] border border-white/10 p-8 shadow-[0_30px_80px_rgba(0,255,134,0.12)] cursor-pointer transition-all duration-300 ${
              isRevealing ? 'scale-95 opacity-50' : 'hover:scale-105'
            }`}
            onClick={drawCard}
          >
            <div className="w-80 h-48 flex items-center justify-center">
              {currentQuestion ? (
                <div className="text-center space-y-4">
                  <div className="text-2xl font-semibold text-[#d1ffd5]">Find someone who...</div>
                  <div className="text-lg text-[#a4ffa4] leading-7">{currentQuestion}</div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="text-6xl text-[#7cff9d]/50">?</div>
                  <div className="text-sm uppercase tracking-[0.4em] text-[#7cff9d]/75">Tap to Draw</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={drawCard}
            className="relative z-10 inline-flex items-center justify-center rounded-full bg-[#0eff70]/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#dcffd4] shadow-[0_0_40px_rgba(0,255,134,0.18)] ring-1 ring-[#0cff8a]/20 transition duration-200 hover:bg-[#0eff70]/15 active:translate-y-[1px]"
          >
            Draw Another Card
          </button>
          <button
            onClick={onBack}
            className="relative z-10 inline-flex items-center justify-center rounded-full bg-[#031107]/50 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#7cff9d]/75 ring-1 ring-[#0cff8a]/10 transition duration-200 hover:bg-[#031107]/70"
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}