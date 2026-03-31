import { motion } from "framer-motion";
import memory1 from "@/assets/memory1.png";
import memory3 from "@/assets/memory3.png";
import memory4 from "@/assets/memory4.png";
import memory5 from "@/assets/memory5.png";
import memory6 from "@/assets/memory6.png";
import memory7 from "@/assets/memory7.png";
import memory8 from "@/assets/memory8.png";
import memory9 from "@/assets/memory9.png";
import memory10 from "@/assets/memory10.png";
import { Sparkles, Camera } from "lucide-react";

interface Props {
  onReturn: () => void;
}

const RollingCat = ({ className, delay = 0, duration = 10 }: { className: string, delay?: number, duration?: number }) => (
  <motion.div
    className={`absolute pointer-events-none z-0 opacity-40 ${className}`}
    animate={{ 
      x: [-100, 100],
      rotate: [0, 720],
      y: [0, -5, 0]
    }}
    transition={{ duration, repeat: Infinity, ease: "linear", delay }}
  >
    <svg width="35" height="35" viewBox="0 0 24 24" fill="#7A5C61">
      <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
    </svg>
  </motion.div>
);

const strips = [
  { rotate: -15, items: [memory1, memory3, memory4], x: -30 },
  { rotate: 5, items: [memory5, memory6, memory7], x: 0 },
  { rotate: 12, items: [memory8, memory9, memory10], x: 30 },
];

const scatteredPhotos = [
  { src: memory1, x: -180, y: -40, rotate: -20, delay: 0.8 },
  { src: memory6, x: 200, y: -80, rotate: 15, delay: 1.0 },
  { src: memory7, x: -220, y: 120, rotate: 18, delay: 1.2 },
  { src: memory10, x: 230, y: 100, rotate: -12, delay: 1.4 },
  { src: memory9, x: 20, y: 220, rotate: 8, delay: 1.6 },
];

const MemoriesPage = ({ onReturn }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4 py-20 overflow-hidden"
  >
    {/* Immersive Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F7] via-[#FAF9F6] to-[#FDF2F4] -z-20" />
    
    {/* Rolling Cats */}
    <RollingCat className="bottom-10 left-0" duration={12} />
    <RollingCat className="bottom-20 right-0" delay={2} duration={15} />

    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-20 relative z-20"
    >
      <motion.div 
        className="flex items-center justify-center gap-2 mb-4"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Camera size={16} className="text-accent" />
        <span className="font-body text-[10px] uppercase tracking-[0.4em] text-primary/60 font-bold">The Archives</span>
        <Sparkles size={16} className="text-accent" />
      </motion.div>
      <h2 className="shimmer-text font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight">
        Captured Moments
      </h2>
    </motion.div>

    {/* Photo strips with blooming entry */}
    <div className="flex gap-6 md:gap-12 mb-20 relative z-10 scale-90 md:scale-100">
      {strips.map((strip, si) => (
        <motion.div
          key={si}
          initial={{ opacity: 0, y: 100, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: strip.rotate, x: strip.x }}
          transition={{ delay: 0.4 + si * 0.2, type: "spring", bounce: 0.3 }}
          whileHover={{ scale: 1.05, zIndex: 30, rotate: 0 }}
          className="bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-2 md:p-3 border-b-[12px] border-[#E5C1CD]/30"
        >
          <div className="flex flex-col gap-2">
            {strip.items.map((img, pi) => (
              <div
                key={pi}
                className="w-24 h-32 md:w-32 md:h-44 rounded-sm overflow-hidden bg-[#FAF9F6] border border-[#E5C1CD]/20"
              >
                <img 
                  src={img} 
                  alt="Memory" 
                  className={`w-full h-full ${[memory6, memory10].includes(img) ? 'object-contain scale-110' : 'object-cover'}`} 
                />
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>

    {/* Scattered Artistic Polaroids */}
    <div className="relative w-full max-w-2xl h-[50vh] flex items-center justify-center mb-12">
      {scatteredPhotos.map((photo, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            x: photo.x, 
            y: photo.y, 
            rotate: photo.rotate 
          }}
          transition={{ delay: photo.delay, type: "spring", bounce: 0.4, duration: 1 }}
          whileHover={{ 
            scale: 1.15, 
            zIndex: 50, 
            rotate: 0,
            boxShadow: "0 30px 60px rgba(0,0,0,0.15)"
          }}
          whileTap={{ scale: 0.95 }}
          className="absolute bg-white p-2 pb-8 md:p-3 md:pb-12 rounded-sm shadow-[0_15px_35px_rgba(0,0,0,0.1)] border border-[#E5C1CD]/40 cursor-grab active:cursor-grabbing group"
        >
          <div className="relative overflow-hidden rounded-sm">
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <img 
              src={photo.src} 
              alt="Memory" 
              className={`w-28 h-28 md:w-40 md:h-40 shadow-inner ${[memory6, memory10].includes(photo.src) ? 'object-contain scale-110' : 'object-cover'}`}
            />
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#D4AF37]/20 rounded-full" />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
        className="glass relative z-10 px-8 py-4 rounded-[2rem] border-white/60 shadow-xl max-w-md text-center"
      >
        <p className="font-display text-xl md:text-2xl font-bold text-[#7A5C61] tracking-tight italic">
          "Every moment with you is a lifetime of happiness."
        </p>
      </motion.div>
    </div>

    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.8 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onReturn}
      className="mt-16 bg-[#7A5C61] text-white font-body font-bold px-12 py-4 rounded-full text-xs tracking-[0.3em] uppercase shadow-2xl z-30 transition-all"
    >
      Return to our world
    </motion.button>
  </motion.div>
);

export default MemoriesPage;


