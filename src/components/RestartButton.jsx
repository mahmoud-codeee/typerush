import { motion } from 'framer-motion';

/**
 * RestartButton — subtle hint at the bottom.
 * Clicking or pressing Tab restarts the game.
 */
export default function RestartButton({ onRestart }) {
  return (
    <motion.div
      className="flex justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.35 }}
    >
      <motion.button
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 bg-surface border border-border hover:border-slate-600 px-5 py-2 rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        onClick={onRestart}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Restart typing test"
      >
        {/* Reload icon (inline SVG — no dependency needed) */}
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 8A6 6 0 1 1 8 2" />
          <polyline points="14 2 14 8 8 8" />
        </svg>
        Restart
        <kbd className="ml-1 text-[0.65rem] bg-surface2 border border-border rounded px-1.5 py-0.5 font-mono text-slate-500">
          Tab
        </kbd>
      </motion.button>
    </motion.div>
  );
}
