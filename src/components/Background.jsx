import { motion } from 'framer-motion';

// Using inline styles — Tailwind purges dynamic class names like bg-accent/40
const ACCENT  = '124, 106, 247'; // #7c6af7
const INDIGO  = '99,  102, 241'; // indigo-500
const VIOLET  = '139, 92,  246'; // violet-500

const orbs = [
  {
    id: 1,
    width: 650, height: 650,
    color: `rgba(${ACCENT}, 0.45)`,
    x: ['-20%', '5%', '-10%', '-20%'],
    y: ['-30%', '-5%',  '-40%', '-30%'],
    duration: 20,
    delay: 0,
  },
  {
    id: 2,
    width: 500, height: 500,
    color: `rgba(${INDIGO}, 0.38)`,
    x: ['55%', '68%', '48%', '55%'],
    y: ['30%',  '52%', '22%', '30%'],
    duration: 26,
    delay: 3,
  },
  {
    id: 3,
    width: 380, height: 380,
    color: `rgba(${VIOLET}, 0.32)`,
    x: ['18%', '32%', '12%', '18%'],
    y: ['58%',  '68%', '46%', '58%'],
    duration: 18,
    delay: 7,
  },
  {
    id: 4,
    width: 280, height: 280,
    color: `rgba(${ACCENT}, 0.28)`,
    x: ['72%', '58%', '78%', '72%'],
    y: ['-10%', '8%', '-18%', '-10%'],
    duration: 22,
    delay: 1,
  },
];

const CHARS = ['a', 's', 'd', 'f', 'j', 'k', 'l', 'g', 'h', 'e', 'r', 't'];

const particles = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  char: CHARS[i % CHARS.length],
  left: `${6 + (i * 6.5) % 88}%`,
  duration: 10 + (i * 1.8) % 12,
  delay: (i * 1.1) % 9,
  opacity: 0.15 + (i % 3) * 0.08,
  fontSize: i % 3 === 0 ? 18 : 14,
}));

export default function Background() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Glowing orbs */}
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          style={{
            position: 'absolute',
            width:  orb.width,
            height: orb.height,
            borderRadius: '50%',
            background: orb.color,
            filter: 'blur(90px)',
          }}
          animate={{ x: orb.x, y: orb.y }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Floating keyboard letters */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            fontFamily: 'monospace',
            fontWeight: 700,
            fontSize: p.fontSize,
            color: `rgba(${ACCENT}, ${p.opacity})`,
          }}
          animate={{ y: ['110vh', '-20vh'] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {p.char}
        </motion.span>
      ))}
    </div>
  );
}
