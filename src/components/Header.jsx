import { motion } from 'framer-motion';

const MuteIcon = ({ muted }) =>
  muted ? (
    /* Speaker with X */
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  ) : (
    /* Speaker with waves */
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );

/**
 * Header — Logo · Mute toggle · High score badge
 */
export default function Header({ highScore, muted, onToggleMute }) {
  return (
    <motion.header
      className="flex items-center justify-between"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Logo */}
      <div className="text-xl sm:text-2xl font-bold tracking-tight select-none" aria-label="TypeRush">
        <span className="text-slate-100">Type</span>
        <span className="text-accent">Rush</span>
      </div>

      {/* Right side: mute + high score */}
      <div className="flex items-center gap-3">

        {/* Mute toggle */}
        <motion.button
          onClick={onToggleMute}
          className={[
            'p-2 rounded-lg border transition-colors duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
            muted
              ? 'text-slate-600 border-border hover:text-slate-400'
              : 'text-slate-400 border-border hover:text-slate-200',
          ].join(' ')}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
        >
          <MuteIcon muted={muted} />
        </motion.button>

        {/* High score badge */}
        <div
          className="flex items-center gap-2 text-sm text-slate-500 bg-surface border border-border px-4 py-1.5 rounded-full"
          aria-label={`Personal best: ${highScore > 0 ? highScore + ' WPM' : 'none yet'}`}
        >
          <span>Best</span>
          <span className="font-semibold text-accent font-mono">
            {highScore > 0 ? `${highScore} WPM` : '—'}
          </span>
        </div>
      </div>
    </motion.header>
  );
}
