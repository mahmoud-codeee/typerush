import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Single character span ────────────────────────────────────────────────────

/**
 * Renders one character from the paragraph.
 * Uses React.memo to avoid re-rendering unchanged characters.
 */
const Char = memo(function Char({ char, status, isCursor }) {
  const colorClass =
    status === 'correct'   ? 'text-slate-200' :
    status === 'incorrect' ? 'text-incorrect'  :
    'text-slate-600'; // pending

  const bgClass = status === 'incorrect' ? 'bg-incorrect/10 rounded-[2px]' : '';

  // Non-breaking space so space characters have the correct width
  const display = char === ' ' ? ' ' : char;

  return (
    <span
      className={`relative font-mono transition-colors duration-75 ${colorClass} ${bgClass} ${isCursor ? 'char-cursor' : ''}`}
      aria-hidden="true"
    >
      {display}
    </span>
  );
});

// ─── Overlay (idle / countdown) ──────────────────────────────────────────────

function Overlay({ phase, countdownNum, onStart }) {
  const isIdle      = phase === 'idle';
  const isCountdown = phase === 'countdown';

  return (
    <AnimatePresence>
      {(isIdle || isCountdown) && (
        <motion.div
          key="overlay"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-bg/90 backdrop-blur-sm cursor-pointer select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={isIdle ? onStart : undefined}
          role="button"
          aria-label={isIdle ? 'Click or press any key to start' : 'Get ready'}
          tabIndex={isIdle ? 0 : -1}
          onKeyDown={e => {
            if (isIdle && e.key === 'Enter') onStart();
          }}
        >
          {isCountdown ? (
            /* Countdown number — scales in */
            <AnimatePresence mode="wait">
              <motion.span
                key={countdownNum}
                className="text-7xl font-bold font-mono text-accent leading-none"
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1,   opacity: 1 }}
                exit={{   scale: 0.8,  opacity: 0 }}
                transition={{ duration: 0.25 }}
                aria-live="assertive"
                aria-label={`Starting in ${countdownNum}`}
              >
                {countdownNum}
              </motion.span>
            </AnimatePresence>
          ) : (
            /* Idle prompt */
            <motion.div
              className="flex flex-col items-center gap-2 text-center px-4"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-slate-400 text-sm sm:text-base font-medium">
                Press any key to start
              </p>
              <p className="text-slate-600 text-xs">
                <kbd className="bg-surface2 border border-border rounded px-1.5 py-0.5 font-mono text-slate-400">
                  Tab
                </kbd>{' '}
                to restart anytime
              </p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main TypingArea component ────────────────────────────────────────────────

/**
 * TypingArea — the core of the game.
 *
 * - Renders each paragraph character as a <Char> span.
 * - Spans are inline, so they naturally wrap to new lines (fixes overflow).
 * - A hidden <input> captures keystrokes on mobile without a visible keyboard.
 * - An overlay covers the area when the game is idle or counting down.
 */
export default function TypingArea({
  chars,
  currentIndex,
  phase,
  countdownNum,
  inputRef,
  onStart,
}) {
  const isActive = phase === 'active';

  return (
    <motion.div
      className={[
        'relative rounded-2xl border bg-surface transition-all duration-300 cursor-text',
        isActive
          ? 'border-accent shadow-[0_0_0_1px_#7c6af7,0_0_28px_rgba(124,106,247,0.12)]'
          : 'border-border',
      ].join(' ')}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
      onClick={() => inputRef.current?.focus()}
      aria-label="Typing area"
    >
      {/* Character display — inline spans that wrap naturally */}
      <div
        className="px-6 py-7 sm:px-8 sm:py-8"
        aria-live="off"
        aria-atomic="false"
      >
        <p
          className="font-mono text-base sm:text-lg leading-[2.2] tracking-wide break-words"
          aria-label="Type this text"
        >
          {chars.map((c, i) => (
            <Char
              key={i}
              char={c.char}
              status={c.status}
              isCursor={i === currentIndex}
            />
          ))}
        </p>
      </div>

      {/* Hidden input to capture keystrokes (especially on mobile) */}
      <input
        ref={inputRef}
        type="text"
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        readOnly
      />

      {/* Idle / Countdown overlay */}
      <Overlay
        phase={phase}
        countdownNum={countdownNum}
        onStart={onStart}
      />
    </motion.div>
  );
}
