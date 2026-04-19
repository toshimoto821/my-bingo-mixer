import { useState } from 'react';
import type { GameMode } from './types';
import { useBingoGame } from './hooks/useBingoGame';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { BingoModal } from './components/BingoModal';
import { CardDeckScreen } from './components/CardDeckScreen';

function App() {
  const [gameMode, setGameMode] = useState<GameMode | null>(null);

  const {
    gameState,
    board,
    winningSquareIds,
    showBingoModal,
    startGame,
    handleSquareClick,
    resetGame,
    dismissModal,
  } = useBingoGame();

  const handleStart = (mode: GameMode) => {
    setGameMode(mode);
    if (mode === 'bingo') {
      startGame();
    }
    // For cardDeck, we'll handle differently
  };

  const handleReset = () => {
    setGameMode(null);
    resetGame();
  };

  if (!gameMode) {
    return (
      <div className="min-h-full relative matrix-glow">
        <StartScreen onStart={handleStart} />
      </div>
    );
  }

  if (gameMode === 'cardDeck') {
    return (
      <div className="min-h-full relative matrix-glow">
        <CardDeckScreen onBack={handleReset} />
      </div>
    );
  }

  return (
    <div className="min-h-full relative matrix-glow">
      {gameState === 'start' ? (
        <StartScreen onStart={handleStart} />
      ) : (
        <>
          <GameScreen
            board={board}
            winningSquareIds={winningSquareIds}
            hasBingo={gameState === 'bingo'}
            onSquareClick={handleSquareClick}
            onReset={handleReset}
          />
          {showBingoModal && <BingoModal onDismiss={dismissModal} />}
        </>
      )}
    </div>
  );
}

export default App;
