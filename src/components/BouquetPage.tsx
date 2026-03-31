import { motion } from "framer-motion";
import bouquetImg from "@/assets/bouquet.png";
import { Sparkles, Flower2 } from "lucide-react";

interface Props {
  onReturn: () => void;
}

const RollingCat = ({ className, delay = 0 }: { className: string, delay?: number }) => (
  <motion.div
    className={`absolute pointer-events-none z-0 opacity-40 ${className}`}
    animate={{ 
      x: [-50, 50],
      rotate: [0, 360],
      y: [0, -10, 0]
    }}
    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay }}
  >
    <svg width="40" height="40" viewBox="0 0 24 24" fill="#7A5C61">
      <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
    </svg>
  </motion.div>
);

const messages = [
  { text: "To my most beautiful Adhira ❤️ 💮", x: -160, y: -160, delay: 0.5 },
  { text: "My literal piece of heaven ❤️ 💮", x: 160, y: -160, delay: 0.7 },
  { text: "Your smile is my favorite view ❤️ 💮", x: -200, y: 0, delay: 0.9 },
  { text: "I'm the luckiest guy to have you ❤️ 💮", x: 200, y: 0, delay: 1.1 },
  { text: "Thank you for being my peace ❤️ 💮", x: -160, y: 160, delay: 1.3 },
  { text: "I love you forever and always ❤️ 💮", x: 160, y: 160, delay: 1.5 },
];

const BouquetPage = ({ onReturn }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4 py-16 overflow-hidden"
  >
    {/* Immersive Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F7] via-white to-[#FDF2F4] -z-20" />
    
    {/* Rolling Cats */}
    <RollingCat className="bottom-20 left-10" delay={0} />
    <RollingCat className="top-20 right-10" delay={6} />

    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-16 relative z-20"
    >
      <motion.div 
        className="flex items-center justify-center gap-2 mb-3"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Flower2 size={16} className="text-accent" />
        <span className="font-body text-[10px] uppercase tracking-[0.4em] text-primary/60 font-bold">The Offering</span>
        <Sparkles size={16} className="text-accent" />
      </motion.div>
      <h2 className="shimmer-text font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight">
        Oriental Lily Bouquet
      </h2>
    </motion.div>

    <div className="relative flex items-center justify-center w-full max-w-4xl min-h-[50vh]">
      {/* Bouquet Centerpiece */}
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ 
          scale: 1, 
          rotate: 0,
          y: [0, -10, 0]
        }}
        transition={{ 
          scale: { type: "spring", bounce: 0.4, duration: 1.5 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        className="relative z-20 group"
      >
        <div className="absolute inset-[-40px] bg-accent/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="relative glass p-6 md:p-10 rounded-[3rem] shadow-[0_30px_70px_rgba(229,193,205,0.4)] border-white/60">
          <img
            src={bouquetImg}
            alt="Oriental Lily bouquet"
            width={240}
            height={240}
            className="object-contain drop-shadow-2xl scale-110 group-hover:scale-125 transition-transform duration-700"
          />
        </div>
      </motion.div>

      {/* Floating Message Bubbles */}
      {messages.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [msg.y, msg.y - 12, msg.y],
            x: [msg.x, msg.x + 6, msg.x]
          }}
          transition={{ 
            opacity: { delay: 1.5 + i * 0.2 },
            scale: { delay: 1.5 + i * 0.2, type: "spring" },
            y: { duration: 4 + i % 2, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 5 + i % 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute z-10 glass px-5 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-white/60 text-[#7A5C61] text-[10px] md:text-sm font-body font-bold whitespace-nowrap tracking-wide cursor-default hover:bg-white transition-all group"
          style={{ 
            left: `calc(50% + ${msg.x}px)`, 
            top: `calc(50% + ${msg.y}px)`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <span className="group-hover:text-accent transition-colors">{msg.text}</span>
        </motion.div>
      ))}
    </div>

    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.8 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onReturn}
      className="mt-20 bg-[#7A5C61] text-white font-body font-bold px-12 py-4 rounded-full text-xs tracking-[0.3em] uppercase shadow-2xl z-30 transition-all"
    >
      Return to our world
    </motion.button>
  </motion.div>
);

export default BouquetPage;


