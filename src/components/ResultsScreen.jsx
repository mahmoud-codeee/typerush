import { motion } from 'framer-motion';

function ResultItem({ label, value, highlight }) {
  return (
    <div className="bg-surface2 rounded-xl p-4 text-left">
      <p className="text-[0.65rem] uppercase tracking-widest text-slate-500 font-medium mb-1">
        {label}
      </p>
      <p className={`text-2xl font-bold font-mono leading-none ${highlight ?? 'text-slate-200'}`}>
        {value}
      </p>
    </div>
  );
}

export default function ResultsScreen({
  wpm, accuracy, correctCount, incorrectCount,
  isNewRecord, duration, onRestart,
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-bg/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label="Game results"
    >
      <motion.div
        className="bg-surface border border-border rounded-2xl p-8 sm:p-10 w-full max-w-sm text-center shadow-2xl"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1,    opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.34, 1.1, 0.64, 1] }}
      >
        <p className="text-[0.65rem] uppercase tracking-widest text-slate-500 font-medium mb-1">
          Your Result
        </p>

        <motion.p
          className="text-7xl font-bold font-mono text-accent leading-none"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1,   opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.3, ease: 'easeOut' }}
          aria-label={`${wpm} words per minute`}
        >
          {wpm}
        </motion.p>
        <p className="text-xs text-slate-500 mt-1 mb-5">words per minute</p>

        {isNewRecord && (
          <motion.div
            className="inline-flex items-center gap-2 bg-accent/10 text-accent border border-accent/25 rounded-full px-4 py-1.5 text-xs font-semibold mb-5"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            role="alert"
          >
            <span aria-hidden="true">🏆</span> New Personal Best!
          </motion.div>
        )}

        <motion.div
          className="grid grid-cols-2 gap-3 mb-6"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.3 }}
        >
          <ResultItem label="Accuracy" value={`${accuracy}%`}  highlight="text-correct" />
          <ResultItem label="Correct"  value={correctCount}    highlight="text-slate-200" />
          <ResultItem label="Mistakes" value={incorrectCount}  highlight={incorrectCount > 0 ? 'text-incorrect' : 'text-slate-200'} />
          <ResultItem label="Duration" value={`${duration}s`} />
        </motion.div>

        <motion.button
          className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          onClick={onRestart}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.28 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Try again"
        >
          Try Again
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
