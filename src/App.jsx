import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTypingGame } from './hooks/useTypingGame';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import TypingArea from './components/TypingArea';
import ResultsScreen from './components/ResultsScreen';
import RestartButton from './components/RestartButton';
import TimeModeSelector from './components/TimeModeSelector';
import Background from './components/Background';

export default function App() {
  const {
    state, countdownNum, inputRef,
    duration, muted,
    startCountdown, reset, setDuration, toggleMute, handleKeydown, handleInput,
  } = useTypingGame();

  // High score — persisted in localStorage
  const [highScore, setHighScore] = useState(
    () => parseInt(localStorage.getItem('typerush_hs') || '0', 10)
  );

  // Save new high score when game finishes
  useEffect(() => {
    if (state.phase === 'finished' && state.wpm > highScore) {
      setHighScore(state.wpm);
      localStorage.setItem('typerush_hs', String(state.wpm));
    }
  }, [state.phase, state.wpm, highScore]);

  // Attach global keydown listener
  useEffect(() => {
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [handleKeydown]);

  const isNewRecord =
    state.phase === 'finished' && state.wpm > 0 && state.wpm >= highScore;

  const isLocked = state.phase === 'countdown' || state.phase === 'active';

  return (
    <MotionConfig reducedMotion="never">
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4 py-10 sm:px-6"
        role="main"
      >
        <Background />

        <div className="w-full max-w-3xl flex flex-col gap-4">

          {/* Logo + Mute + High Score */}
          <Header highScore={highScore} muted={muted} onToggleMute={toggleMute} />

          {/* Time mode selector */}
          <TimeModeSelector
            duration={duration}
            onChange={setDuration}
            disabled={isLocked}
          />

          {/* WPM / Accuracy / Timer cards */}
          <StatsBar
            wpm={state.wpm}
            accuracy={state.accuracy}
            timeLeft={state.timeLeft}
            phase={state.phase}
          />

          {/* Main typing area */}
          <TypingArea
            chars={state.chars}
            currentIndex={state.index}
            phase={state.phase}
            countdownNum={countdownNum}
            inputRef={inputRef}
            onStart={startCountdown}
            onInput={handleInput}
          />

          {/* Restart hint */}
          <RestartButton onRestart={reset} />

        </div>

        {/* Results overlay */}
        {state.phase === 'finished' && (
          <ResultsScreen
            wpm={state.wpm}
            accuracy={state.accuracy}
            correctCount={state.correctCount}
            incorrectCount={state.incorrectCount}
            isNewRecord={isNewRecord}
            duration={duration}
            onRestart={reset}
          />
        )}
      </div>
    </MotionConfig>
  );
}
