import { motion, AnimatePresence } from 'framer-motion';

/**
 * A single stat card with label and value.
 */
function StatCard({ label, value, valueClass, index, pulse }) {
  return (
    <motion.div
      className="bg-surface border border-border rounded-xl px-5 py-4 flex flex-col gap-1 flex-1 min-w-0"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      role="status"
      aria-label={`${label}: ${value}`}
    >
      <span className="text-[0.65rem] uppercase tracking-widest text-slate-500 font-medium">
        {label}
      </span>

      {pulse ? (
        /* Remount each second to retrigger the scale animation */
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            className={`text-3xl font-bold font-mono leading-none tabular-nums ${valueClass}`}
            initial={{ scale: 1.35, opacity: 0.7 }}
            animate={{ scale: 1,    opacity: 1   }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      ) : (
        <span className={`text-3xl font-bold font-mono leading-none tabular-nums ${valueClass}`}>
          {value}
        </span>
      )}
    </motion.div>
  );
}

/**
 * StatsBar — WPM, Accuracy, Time Left.
 * Time card pulses on every tick when timeLeft ≤ 15.
 */
export default function StatsBar({ wpm, accuracy, timeLeft, phase }) {
  const isUrgent = timeLeft <= 15 && phase === 'active';

  // Timer color based on urgency
  const timerColor =
    timeLeft <= 10 ? 'text-incorrect' :
    timeLeft <= 20 ? 'text-amber-400' :
    'text-slate-200';

  return (
    <div className="flex gap-3 sm:gap-4" aria-label="Game statistics">
      <StatCard label="WPM"      value={wpm}           valueClass="text-accent"  index={0} />
      <StatCard label="Accuracy" value={`${accuracy}%`} valueClass="text-correct" index={1} />
      <StatCard label="Time"     value={timeLeft}       valueClass={timerColor}   index={2} pulse={isUrgent} />
    </div>
  );
}
