import { motion } from "framer-motion";
import calendarIcon from "@/assets/calendar-icon.png";
import puppyImg from "@/assets/puppy.png";
import { Heart, Stars, Sparkles, Wand2 } from "lucide-react";

interface Props {
  onYes: () => void;
  onNo: () => void;
}

const MeshBackground = () => (
  <div className="absolute inset-0 -z-30 overflow-hidden pointer-events-none">
    <motion.div
      animate={{ 
        x: [0, 50, 0],
        y: [0, 30, 0],
        scale: [1, 1.1, 1]
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#E5C1CD]/20 blur-[120px]"
    />
    <motion.div
      animate={{ 
        x: [0, -40, 0],
        y: [0, 60, 0],
        scale: [1, 1.2, 1]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#D4AF37]/10 blur-[100px]"
    />
  </div>
);

const FloatingOrchid = ({ className, delay = 0 }: { className: string, delay?: number }) => (
  <motion.div
    className={`absolute text-primary/10 pointer-events-none z-10 ${className}`}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: 0.15,
      scale: 1,
      rotate: [0, 360],
      y: [0, -30, 0],
      x: [0, 15, 0]
    }}
    whileHover={{ scale: 1.2, opacity: 0.3 }}
    transition={{ duration: 12, repeat: Infinity, ease: "linear", delay }}
  >
    <svg width="80" height="80" viewBox="0 0 100 100" fill="currentColor">
      <path d="M50 20C40 25 20 50 50 90C80 50 60 25 50 20Z" />
      <path d="M30 40C20 45 10 70 50 95C90 70 80 45 70 40Z" opacity="0.4" />
      <circle cx="50" cy="90" r="4" fill="#D4AF37" opacity="0.3" />
    </svg>
  </motion.div>
);

const ProposalPage = ({ onYes, onNo }: Props) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)", 
      transition: { 
        type: "spring" as const, 
        bounce: 0.3, 
        duration: 1.2 
      } 
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4 overflow-hidden"
    >
      <MeshBackground />
      
      {/* Dynamic Florals */}
      <FloatingOrchid className="top-10 left-10 scale-125" />
      <FloatingOrchid className="bottom-20 right-10 scale-150" delay={3} />
      <FloatingOrchid className="top-1/2 right-20 scale-75" delay={6} />
      <FloatingOrchid className="bottom-40 left-20 scale-110" delay={1.5} />

      {/* Persistent Decorative Element */}
      <motion.div 
        className="absolute bottom-20 left-10 text-primary/5 -z-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <Heart size={400} fill="currentColor" stroke="none" />
      </motion.div>

      {/* Calendar Note */}
      <motion.div
        variants={itemVariants}
        className="absolute top-8 right-8 md:top-14 md:right-20 glass p-3.5 rounded-[2rem] shadow-2xl z-20 border-white/60"
      >
        <div className="relative">
          <motion.img
            src={calendarIcon}
            alt="Calendar"
            width={70}
            height={70}
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="drop-shadow-lg"
          />
          <div className="absolute -top-1 -right-1 bg-accent w-4 h-4 rounded-full border-2 border-white animate-pulse" />
        </div>
      </motion.div>

      <motion.div variants={containerVariants} className="flex flex-col items-center text-center max-w-5xl">
        {/* Animated Badge */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center gap-3 mb-8 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/60 shadow-lg text-primary"
        >
          <Wand2 size={16} className="text-accent" />
          <span className="font-body text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase opacity-70">A Masterpiece Awaits</span>
          <Sparkles size={16} className="text-accent" />
        </motion.div>

        {/* Cinematic Headline */}
        <motion.h1 
          className="shimmer-text font-display text-4xl md:text-8xl font-black mb-16 tracking-tighter leading-none uppercase drop-shadow-xl"
          initial="hidden"
          animate="visible"
          variants={itemVariants}
        >
          will you be <br className="hidden md:block" /> my girlfriend
        </motion.h1>

        {/* Mascot with Breathing Glow */}
        <motion.div 
          variants={itemVariants}
          className="relative mb-20 group scale-90 md:scale-100"
        >
          {/* Layered Halo */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-[-40px] bg-accent/20 blur-[60px] rounded-full group-hover:bg-primary/20 transition-all duration-700" 
          />
          <motion.div 
            animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute inset-[-60px] bg-primary/10 blur-[80px] rounded-full" 
          />
          
          <div className="relative p-6 glass rounded-[4rem] border-white/80 shadow-[0_40px_100px_rgba(0,0,0,0.1)]">
            <motion.img
              src={puppyImg}
              alt="Cute mascot"
              width={260}
              height={260}
              animate={{ y: [0, -15, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 object-contain drop-shadow-2xl brightness-105"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 bg-black/5 blur-xl rounded-full" />
        </motion.div>

        {/* High-End Buttons */}
        <div className="flex gap-8 flex-wrap justify-center relative z-20">
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.1, y: -8, boxShadow: "0 30px 60px rgba(122,92,97,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onYes}
            className="bg-[#7A5C61] text-white font-body font-bold px-14 py-5 rounded-[2rem] text-sm md:text-base tracking-[0.3em] uppercase shadow-2xl transition-all duration-300 flex items-center gap-4 group overflow-hidden relative"
          >
            <span className="relative z-10">Yes Please</span>
            <Heart size={20} fill="currentColor" className="relative z-10 group-hover:scale-125 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -2, backgroundColor: "rgba(255,251,252,0.8)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onNo}
            className="bg-white/40 backdrop-blur-md text-[#7A5C61] font-body font-bold px-14 py-5 rounded-[2rem] text-sm md:text-base tracking-[0.3em] uppercase shadow-xl border border-white/60 transition-all duration-300"
          >
            No Thank You
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};


export default ProposalPage;


