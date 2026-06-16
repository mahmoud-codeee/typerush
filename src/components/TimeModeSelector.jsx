import { motion } from 'framer-motion';

const MODES = [15, 30, 60];

/**
 * TimeModeSelector — pill buttons for 15s / 30s / 60s.
 * Disabled during countdown and active phases.
 */
export default function TimeModeSelector({ duration, onChange, disabled }) {
  return (
    <motion.div
      className="flex justify-center gap-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
    >
      {MODES.map((mode) => {
        const isActive = duration === mode;
        return (
          <motion.button
            key={mode}
            onClick={() => !disabled && onChange(mode)}
            disabled={disabled}
            className={[
              'px-4 py-1.5 rounded-full text-xs font-semibold font-mono transition-all duration-150',
              'border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
              isActive
                ? 'bg-accent/20 border-accent text-accent'
                : 'bg-transparent border-border text-slate-500 hover:border-slate-500 hover:text-slate-300',
              disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
            ].join(' ')}
            whileHover={!disabled ? { scale: 1.06 } : {}}
            whileTap={!disabled  ? { scale: 0.94 } : {}}
            aria-pressed={isActive}
            aria-label={`Set timer to ${mode} seconds`}
          >
            {mode}s
          </motion.button>
        );
      })}
    </motion.div>
  );
}
