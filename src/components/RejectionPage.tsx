import { motion } from "framer-motion";
import angryMeme from "@/assets/angry-meme.png";

interface Props {
  onTryAgain: () => void;
}

const RejectionPage = ({ onTryAgain }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4"
  >
    <motion.img
      src={angryMeme}
      alt="Angry face"
      width={200}
      height={200}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", bounce: 0.5 }}
    />
    
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="font-display text-2xl md:text-4xl font-bold text-foreground mt-6 mb-8 text-center"
    >
      I promise you'll like it 💕
    </motion.h2>
    
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      onClick={onTryAgain}
      className="bg-primary text-primary-foreground font-body font-bold px-8 py-3 rounded-full text-lg tracking-wide shadow-lg"
    >
      Try Again
    </motion.button>
  </motion.div>
);

export default RejectionPage;


