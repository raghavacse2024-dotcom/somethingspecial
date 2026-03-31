import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import kittyImg from "@/assets/kitty-surprise.png";
import cakeImg from "@/assets/lily-cake.png";
import { Sparkles, Heart, Gift, PartyPopper } from "lucide-react";

const RollingCat = ({ className, delay = 0, duration = 12 }: { className: string, delay?: number, duration?: number }) => (
  <motion.div
    className={`absolute pointer-events-none z-0 opacity-40 ${className}`}
    animate={{ 
      x: [-120, 120],
      rotate: [0, 720],
      y: [0, -8, 0]
    }}
    transition={{ duration, repeat: Infinity, ease: "linear", delay }}
  >
    <svg width="40" height="40" viewBox="0 0 24 24" fill="#7A5C61">
      <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
    </svg>
  </motion.div>
);

const FloralCelebration = () => (
  <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute text-[#D4AF37]/10"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: [0, 0.4, 0],
          scale: [0.5, 1.5, 0.5],
          rotate: [0, 360]
        }}
        transition={{ 
          duration: 8 + Math.random() * 5, 
          repeat: Infinity, 
          delay: i * 1.2 
        }}
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`
        }}
      >
        <Sparkles size={40 + Math.random() * 60} />
      </motion.div>
    ))}
  </div>
);

const FinalSurprise = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const handleUnlock = () => {
    if (name.toLowerCase() === "adhira" && date === "22/12/25") {
      setUnlocked(true);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF9F6] via-white to-[#FDF2F4] -z-20" />
      
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="unlock"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center z-10 px-4 w-full max-w-md"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-8"
            >
              <img src={kittyImg} alt="Mystery" width={140} className="drop-shadow-2xl" />
            </motion.div>

            <div className="glass p-8 md:p-10 rounded-[3rem] w-full border-white/60 shadow-2xl text-center">
              <motion.div 
                className="flex items-center justify-center gap-2 mb-4"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Gift size={16} className="text-accent" />
                <span className="font-body text-[10px] uppercase tracking-[0.4em] text-primary/60 font-bold">The Final Secret</span>
                <Sparkles size={16} className="text-accent" />
              </motion.div>
              
              <h2 className="shimmer-text font-display text-3xl font-extrabold uppercase tracking-tight mb-8">
                Reveal Perfection
              </h2>

              <div className="space-y-6">
                <div className="relative group">
                  <input
                    type="text"
                    value={name}
                    placeholder="name"
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/40 border border-white/60 rounded-2xl px-6 py-4 font-body text-sm text-[#7A5C61] focus:outline-none focus:ring-2 focus:ring-[#E5C1CD] transition-all placeholder:text-[#7A5C61]/40"
                  />
                </div>
                <div className="relative group">
                  <input
                    type="text"
                    value={date}
                    placeholder="date (DD/MM/YY)"
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white/40 border border-white/60 rounded-2xl px-6 py-4 font-body text-sm text-[#7A5C61] focus:outline-none focus:ring-2 focus:ring-[#E5C1CD] transition-all placeholder:text-[#7A5C61]/40"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleUnlock}
                  className="w-full bg-[#7A5C61] text-white font-body font-bold py-4 rounded-2xl text-xs tracking-[0.3em] uppercase shadow-xl transition-all"
                >
                  Unlock Our Future
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center w-full min-h-screen relative z-10 px-4 py-24 overflow-y-auto"
          >
            <FloralCelebration />
            <RollingCat className="bottom-10 left-0" duration={10} />
            <RollingCat className="top-20 right-0" delay={4} duration={14} />
            <RollingCat className="bottom-1/2 left-0 opacity-20" delay={8} duration={18} />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ 
                scale: 1,
                y: [0, -15, 0]
              }}
              transition={{ 
                scale: { type: "spring", bounce: 0.4, duration: 1.5 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative mb-16 z-20 group"
            >
              <div className="absolute inset-[-40px] bg-accent/20 blur-[80px] rounded-full" />
              <div className="relative glass p-6 md:p-10 rounded-[4rem] shadow-[0_40px_100px_rgba(229,193,205,0.6)] border-white/80">
                <img
                  src={cakeImg}
                  alt="Lily Birthday Cake"
                  width={280}
                  className="rounded-[3.5rem] object-contain"
                />
                <motion.div 
                  initial={{ scale: 0, rotate: 20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1, type: "spring", bounce: 0.6 }}
                  className="absolute -top-6 -right-6 bg-[#D4AF37] text-white w-20 h-20 flex items-center justify-center rounded-full font-display font-bold text-3xl shadow-2xl border-4 border-white"
                >
                  17
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16 relative z-20"
            >
              <motion.div 
                className="flex items-center justify-center gap-3 mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <PartyPopper size={24} className="text-[#D4AF37]" />
                <h2 className="shimmer-text font-display text-4xl md:text-7xl font-extrabold uppercase tracking-tighter leading-none">
                  Happy Birthday <br /> Bangarammm!
                </h2>
                <PartyPopper size={24} className="text-[#D4AF37]" />
              </motion.div>
              <p className="font-body text-[#7A5C61]/60 text-xs md:text-sm uppercase tracking-[0.6em] font-bold">Our Journey Begins at 17</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="glass relative max-w-3xl w-full p-10 md:p-20 shadow-[0_50px_120px_rgba(0,0,0,0.1)] border-white/60 rounded-[4rem] z-20"
            >
              <div className="absolute top-10 right-10 opacity-10 text-[#7A5C61]">
                <Heart size={120} fill="currentColor" />
              </div>
              
              <div className="relative font-body text-[#7A5C61] leading-[2] space-y-10 text-justify italic">
                <p className="font-display text-3xl md:text-5xl not-italic text-gradient font-black tracking-tighter mb-12">
                  My Dearest {name},
                </p>
                
                <p className="text-lg md:text-xl">
                  Happy birthday to the most amazing girl in my life. To my love, my sunshine, my sweetheart, my everything. Happy birthday to the most beautiful girl, the one who makes my heart smile every single day. Your smile is what makes me smile and keeps me alive. Having you in my life is the best thing that has ever happened to me.
                </p>

                <p className="text-lg md:text-xl">
                  I want this to be your best birthday ever. I wish that the world was kinder to you. You have been through a lot and yet you still smile every day and put a smile on others’ faces too. You are so kind and amazing. You are so brave and strong.
                </p>

                <p className="text-lg md:text-xl">
                  Now that I’m here, you don’t have to worry about anything! I’ll make sure that you are always happy. I’ll make sure you are always smiling. I promise to take good care of you and stay by your side forever.
                </p>

                <div className="pt-16 border-t border-[#D4AF37]/20 text-center">
                  <p className="text-[#7A5C61]/60 text-xs uppercase tracking-widest mb-4">Forever Yours, <br /> <span className="font-display text-2xl font-black">praneeth</span></p>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Heart size={32} className="mx-auto text-accent mb-4" fill="currentColor" />
                  </motion.div>
                  <p className="font-display text-3xl md:text-4xl font-black text-gradient uppercase tracking-tight">With All My Love</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="mt-24 flex gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              {["💮", "✨", "🌸", "💮", "💖"].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="text-5xl drop-shadow-xl"
                  animate={{ 
                    y: [0, -30, 0], 
                    scale: [1, 1.4, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ delay: i * 0.15, repeat: Infinity, duration: 3, ease: "easeInOut" }}
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FinalSurprise;


