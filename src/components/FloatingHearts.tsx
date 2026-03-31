import { motion } from "framer-motion";

// Hanging hearts on strings from top-left (like in the video)
const hangingHearts = [
  { x: 5, stringH: 40, size: 22, delay: 0 },
  { x: 10, stringH: 70, size: 18, delay: 0.3 },
  { x: 16, stringH: 55, size: 26, delay: 0.6 },
  { x: 22, stringH: 85, size: 16, delay: 0.2 },
  { x: 8, stringH: 100, size: 20, delay: 0.5 },
  { x: 28, stringH: 45, size: 14, delay: 0.8 },
];

const FloatingHearts = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    {/* Hanging hearts on strings from top-left */}
    {hangingHearts.map((h, i) => (
      <motion.div
        key={`hang-${i}`}
        className="absolute top-0"
        style={{ left: `${h.x}%` }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: h.delay, duration: 0.6 }}
      >
        {/* String */}
        <div
          className="w-px bg-primary/30 mx-auto"
          style={{ height: h.stringH }}
        />
        {/* Heart */}
        <motion.svg
          width={h.size}
          height={h.size}
          viewBox="0 0 24 24"
          fill="hsl(var(--primary))"
          className="-mt-1"
          style={{ marginLeft: -h.size / 2 + 0.5 }}
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, delay: h.delay }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      </motion.div>
    ))}

    {/* Small floating hearts drifting around */}
    {Array.from({ length: 6 }, (_, i) => (
      <motion.div
        key={`float-${i}`}
        className="absolute text-primary/20"
        style={{
          left: `${50 + Math.sin(i * 1.5) * 40}%`,
          top: `${20 + i * 12}%`,
        }}
        animate={{
          y: [0, -15, 0],
          x: [0, Math.sin(i) * 10, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 4 + i,
          repeat: Infinity,
          delay: i * 0.5,
        }}
      >
        <svg width={10 + i * 3} height={10 + i * 3} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>
    ))}
  </div>
);

export default FloatingHearts;


