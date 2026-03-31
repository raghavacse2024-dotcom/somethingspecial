import { motion } from "framer-motion";
import cameraIcon from "@/assets/camera-icon.png";
import letterIcon from "@/assets/letter-icon.png";
import bowIcon from "@/assets/bow-icon.png";
import flowersIcon from "@/assets/flowers-icon.png";
import { Sparkles } from "lucide-react";

interface Props {
  onSelect: (id: string) => void;
}

const items = [
  { id: "photos", icon: cameraIcon, label: "Memories", color: "from-[#7A5C61]/10" },
  { id: "letter", icon: letterIcon, label: "Heartfelt Letter", color: "from-[#D4AF37]/10" },
  { id: "bouquet", icon: bowIcon, label: "Virtual Bouquet", color: "from-[#7A5C61]/10" },
  { id: "flowers", icon: flowersIcon, label: "Floral Notes", color: "from-[#D4AF37]/10" },
];

const SurpriseGrid = ({ onSelect }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4 overflow-hidden"
  >
    {/* Decorative Background Glows */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />

    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-12"
    >
      <motion.div 
        className="flex items-center justify-center gap-2 mb-4"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Sparkles size={16} className="text-accent" />
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-primary/60 font-bold">The Collection</span>
        <Sparkles size={16} className="text-accent" />
      </motion.div>
      
      <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#7A5C61] tracking-tight mb-2 uppercase">
        Crafted For You
      </h2>
      <p className="font-body text-xs md:text-sm text-muted-foreground/80 tracking-widest uppercase">
        Explore each gift to reveal your surprises
      </p>
    </motion.div>

    <div className="grid grid-cols-2 gap-6 md:gap-8 max-w-xl w-full">
      {items.map((item, i) => (
        <motion.button
          key={item.id}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.1, duration: 0.6, type: "spring" }}
          whileHover={{ 
            scale: 1.05, 
            y: -8,
            rotateX: 5,
            rotateY: 5,
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(item.id)}
          className="group relative"
        >
          {/* Glowing Halo */}
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 blur-2xl rounded-3xl transition-all duration-500 -z-10" />
          
          <div className={`glass relative overflow-hidden rounded-[2rem] p-8 flex flex-col items-center justify-center aspect-square shadow-[0_15px_35px_rgba(0,0,0,0.05)] border border-white/60 group-hover:border-accent/40 group-hover:shadow-[0_25px_50px_rgba(212,175,55,0.15)] transition-all duration-500`}>
            {/* Inner Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} to-transparent opacity-50`} />
            
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
              className="relative z-10 mb-5"
            >
              <img
                src={item.icon}
                alt={item.label}
                width={100}
                height={100}
                loading="lazy"
                className="object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>

            <span className="relative z-10 font-display text-xs md:text-sm font-bold tracking-[0.1em] text-[#7A5C61] uppercase mt-2 group-hover:text-accent transition-colors duration-300">
              {item.label}
            </span>

            {/* Decorative Corner */}
            <div className="absolute top-4 right-4 w-6 h-6 border-t font-bold border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors" />
          </div>
        </motion.button>
      ))}
    </div>
  </motion.div>
);

export default SurpriseGrid;


