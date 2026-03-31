import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import portraitImg from "@/assets/portrait.png";
import { Sparkles, Heart } from "lucide-react";
import { useState, useEffect } from "react";

interface Props {
  onReturn: () => void;
}

const compliments = [
  { text: "I love your smile 🖤 💮", delay: 0 },
  { text: "I love your nose 🖤 💮", delay: 0.5 },
  { text: "I love your cheeks 🖤 💮", delay: 1 },
  { text: "I love your lips 🖤 💮", delay: 1.5 },
  { text: "I love your eyes 🖤 💮", delay: 2 },
  { text: "I love your hair 🖤 💮", delay: 2.5 },
];

const FallingPetal = ({ delay = 0 }: { delay?: number }) => (
  <motion.div
    initial={{ y: -20, x: Math.random() * 400 - 200, rotate: 0, opacity: 0 }}
    animate={{ 
      y: ["0vh", "110vh"],
      x: [0, Math.random() * 100 - 50],
      rotate: [0, 360],
      opacity: [0, 0.4, 0]
    }}
    transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, delay, ease: "linear" }}
    className="absolute top-0 text-[#E5C1CD]/30 pointer-events-none z-50"
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C12 2 15 10 12 12C9 14 12 22 12 22C12 22 15 14 12 12C9 10 12 2 12 2Z" />
    </svg>
  </motion.div>
);

const OrnateMasterpieceFrame = ({ children, mouseX, mouseY }: { children: React.ReactNode, mouseX: any, mouseY: any }) => {
  const frameX = useTransform(mouseX, [-500, 500], [-15, 15]);
  const frameY = useTransform(mouseY, [-500, 500], [-15, 15]);
  
  return (
    <div className="relative group p-12 md:p-16">
      {/* Outer Glow */}
      <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      {/* Frame Layers */}
      <motion.div 
        style={{ x: frameX, y: frameY }}
        className="absolute inset-0 border-[6px] border-[#D4AF37]/40 rounded-[4rem] z-30 shadow-[0_40px_80px_rgba(0,0,0,0.2)] pointer-events-none"
      >
        {/* Intricate Corner Filigree */}
        {[
          { pos: "top-[-20px] left-[-20px]", rot: 0 },
          { pos: "top-[-20px] right-[-20px]", rot: 90 },
          { pos: "bottom-[-20px] right-[-20px]", rot: 180 },
          { pos: "bottom-[-20px] left-[-20px]", rot: 270 }
        ].map((corner, i) => (
          <motion.div 
            key={i} 
            className={`absolute ${corner.pos} text-[#D4AF37]`}
            style={{ rotate: corner.rot }}
            initial={{ scale: 0, rotate: corner.rot - 45 }}
            animate={{ scale: 1, rotate: corner.rot }}
            transition={{ type: "spring", delay: 1 + i * 0.2 }}
          >
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 10C30 10 50 30 50 50C50 70 70 90 90 90" strokeDasharray="2 2" opacity="0.3" />
              <path d="M10 50C10 30 30 10 50 10C70 10 90 30 90 50" />
              <circle cx="10" cy="10" r="4" fill="currentColor" />
              <path d="M50 10Q70 10 70 30" />
              <path d="M10 50Q10 70 30 70" />
            </svg>
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative Inner Border */}
      <div className="absolute inset-4 border border-white/20 rounded-[3.5rem] z-30" />

      {/* Content Container */}
      <motion.div 
        style={{ x: useTransform(mouseX, [-500, 500], [-8, 8]), y: useTransform(mouseY, [-500, 500], [-8, 8]) }}
        className="relative z-20"
      >
        {children}
        
        {/* Dynamic Glint Animation */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent skew-x-12 z-40 rounded-[3rem] pointer-events-none"
          animate={{ x: ["-200%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
};

const PhotoComplimentsPage = ({ onReturn }: Props) => {
  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX - window.innerWidth / 2);
    mouseY.set(clientY - window.innerHeight / 2);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseMove={handleMouseMove}
      className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4 overflow-hidden"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 bg-[#FAF9F6] -z-20" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 blur-[150px] rounded-full -z-10"
      />

      {/* Falling Petals Effect */}
      {[...Array(15)].map((_, i) => (
        <FallingPetal key={i} delay={i * 0.8} />
      ))}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 z-20"
      >
        <motion.div 
          className="flex items-center justify-center gap-2 mb-4 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/60 shadow-lg"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles size={14} className="text-accent" />
          <span className="font-body text-[10px] uppercase tracking-[0.5em] text-primary/70 font-bold">Museum of My Heart</span>
          <Sparkles size={14} className="text-accent" />
        </motion.div>
        <h2 className="shimmer-text font-display text-4xl md:text-7xl font-extrabold uppercase tracking-tighter drop-shadow-sm leading-tight">
          You Are My <br /> Greatest View
        </h2>
      </motion.div>

      <OrnateMasterpieceFrame mouseX={mouseX} mouseY={mouseY}>
        <div className="relative flex items-center justify-center">
          {/* Compliments drifting around */}
          {compliments.map((comp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: 0.9, 
                scale: 1, 
                y: [0, -20, 0], 
                x: [0, i % 2 === 0 ? 15 : -15, 0] 
              }}
              transition={{ 
                opacity: { delay: 2 + i * 0.3 }, 
                scale: { delay: 2 + i * 0.3 }, 
                y: { duration: 5 + i, repeat: Infinity }, 
                x: { duration: 6 + i, repeat: Infinity } 
              }}
              className="absolute z-40 glass px-8 py-3.5 rounded-[2rem] shadow-2xl border border-white/80 text-[#7A5C61] font-bold text-[10px] md:text-xs tracking-widest uppercase"
              style={{ 
                left: `${(i % 2) * 80 - 15}%`, 
                top: `${10 + i * 14}%`,
              }}
            >
              {comp.text}
            </motion.div>
          ))}

          <motion.div
            initial={{ scale: 0, rotate: -5, filter: "blur(20px)" }} 
            animate={{ scale: 1, rotate: 0, filter: "blur(0px)" }}
            transition={{ type: "spring", bounce: 0.3, duration: 1.5, delay: 0.5 }}
            className="relative z-20 group overflow-hidden rounded-[3rem]"
          >
            <img 
              src={portraitImg} 
              alt="Portrait" 
              className="w-72 h-96 md:w-96 md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            {/* Soft inner glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#7A5C61]/20 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </OrnateMasterpieceFrame>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
        whileHover={{ scale: 1.1, y: -5, boxShadow: "0 20px 45px rgba(122,92,97,0.3)" }}
        whileTap={{ scale: 0.95 }}
        onClick={onReturn}
        className="mt-20 bg-[#7A5C61] text-white font-body font-bold px-16 py-5 rounded-[2rem] text-[10px] md:text-xs tracking-[0.4em] uppercase shadow-2xl z-30 transition-all border border-white/20"
      >
        Return to our world
      </motion.button>
    </motion.div>
  );
};

export default PhotoComplimentsPage;

