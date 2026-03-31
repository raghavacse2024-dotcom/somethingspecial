import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";

interface Props {
  onReturn: () => void;
}

const RollingCat = ({ className, delay = 0 }: { className: string, delay?: number }) => (
  <motion.div
    className={`absolute pointer-events-none z-0 opacity-30 ${className}`}
    animate={{ 
      x: [-100, 100],
      rotate: [0, 360],
      y: [0, -10, 0]
    }}
    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay }}
  >
    <svg width="40" height="40" viewBox="0 0 24 24" fill="#7A5C61">
      <path d="M12 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
    </svg>
  </motion.div>
);

const LilyDecoration = () => (
  <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
    {/* Falling Petals */}
    {[...Array(8)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-3 h-3 text-primary/10"
        initial={{ y: -20, x: Math.random() * 100 + "%", rotate: 0 }}
        animate={{ 
          y: "110vh", 
          x: (Math.random() * 100 - 50) + "%", 
          rotate: 360 
        }}
        transition={{ 
          duration: 12 + Math.random() * 8, 
          repeat: Infinity, 
          delay: i * 1.5,
          ease: "linear"
        }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>
    ))}

    {/* Ornate Vines */}
    <motion.div
      className="absolute top-0 left-0 text-[#D4AF37]/20"
      animate={{ opacity: [0.1, 0.3, 0.1] }}
      transition={{ duration: 5, repeat: Infinity }}
    >
      <svg width="400" height="400" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        <path d="M0 0Q50 0 50 50T100 100" strokeDasharray="2 2" />
        <circle cx="50" cy="50" r="2" fill="currentColor" />
      </svg>
    </motion.div>
  </div>
);

const LoveLetterPage = ({ onReturn }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4 py-16 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6] via-white to-[#FDF2F4] -z-20" />
    <LilyDecoration />
    <RollingCat className="top-1/4 right-0" delay={2} />
    <RollingCat className="bottom-1/4 left-0" delay={5} />

    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-12 relative z-20"
    >
      <motion.div 
        className="flex items-center justify-center gap-2 mb-3"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Heart size={14} className="text-accent" />
        <span className="font-body text-[10px] uppercase tracking-[0.4em] text-primary/60 font-bold">Deep Emotions</span>
        <Sparkles size={14} className="text-accent" />
      </motion.div>
      <h2 className="shimmer-text font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight">
        Words From My Heart
      </h2>
    </motion.div>

    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
      className="relative max-w-3xl w-full glass p-8 md:p-16 shadow-[0_30px_80px_rgba(0,0,0,0.08)] border-white/60 rounded-[3rem] z-20 group"
    >
      {/* Decorative Corner */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]/20 rounded-tl-2xl group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
      
      <div className="max-h-[55vh] overflow-y-auto pr-6 custom-scrollbar text-[#7A5C61]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="font-body text-base md:text-lg leading-[2] space-y-8 text-justify italic"
        >
          <p>
            I love you Adhira. But do you know why I love you? It’s because you are something special. I’m at my lowest right now, but you said that you’ll stay. You said that you’ll wait for me to get better. You made me feel like I’m worth loving too. I started focusing on myself after we started talking. 
          </p>
          <p>
            You made me yearn for a future I never wanted before, a future with you in it as my wife. You made me feel better. You make me happy, happier than I ever was. I’ve changed a lot since we started talking, and it’s for the better. Do you know how much I love you? I love you so much that you could stab me with a sword, and I would still come closer to you just so that I could hug you. 
          </p>
          <p>
            I yearn to feel your touch. I want to know how your touch feels like. I want to know how you smell like. I want to feel your kiss. I want to feel your breath. I love you so much. I love you more than you think I do. I love you more than I think I know. No matter what, my love for you would never fade, it’ll only grow. Every day, every hour, every minute, and every second. 
          </p>
          <p>
            Even if you push me away, I’ll run back to you. I’d rather be with you even if it’s hurting me than be happy with someone else. I’d rather mean something small to you than be someone else’s love. The one I love is you. All I want is you. I don’t think I could ever explain how much I love you. I can’t put it in words. I’ll always love you. 
          </p>
          <p>
            Do you know what I love about you? EVERYTHING! I love how kind you are, I love how caring you are, I love how emotional you are, I love how empathetic you are, I love how you always try to put others before you, I love that you’re very considerate, I love the way you talk, I love the way you think, I love the way you put things, I love how you take care of me, I love the way you love me, I love the thought that you love me, I love your honesty, I love how you are very independent, I love your name, I love your lips, I love your cheeks, I love your affection, I love that you’re so brave, I love your voice, I love how you sound, I love the way you laugh, I love how your lips curve when you smile, your smile feels so soft and genuine, I love your smile so much that your smile makes me smile too. 
          </p>
          <p>
            I love your patience, I love your chatti mukku, it’s soooo cuteeee. I love everything about you. Do you know why I’m so sure of you? It’s because my days they begin with your name and nights end with your breath. You are the first person I think of when I wake up and the last person when I go to sleep. Whenever I’m busy doing something or hanging out with my friends, you’re the only person I think of. Wherever I go, I always wish that you were here with me. I feel so comfortable talking to you. 
          </p>
          <p>
            I mention you in my prayers every time I go to a temple. I always pray for us to be together forever. That’s when I knew that I’m in love with you. Not normal love, something very deep. Do you know when I truly fell for you? It was when you wrote my name in the snow, it made me feel special because many people asked you to write their names, but you wrote my name first. It made me happy. 
          </p>
          <p>
            Maybe it's a little bit rushed, maybe it's a little too soon but I'm hopelessly in love with you. I can’t promise a perfect relationship, but I promise to take good care of you. I promise to put effort into us every single day. I promise to support you and stand by your side no matter what. I promise a home where no one is angry. I promise to never shout at you. I promise to be gentle with you no matter what. 
          </p>
          <p>
            I promise I’ll make you happy, happier than you’ve ever been. You shine very bright in my eyes when you smile, i promise to keep that smile on your face forever. I always wonder what if I had never created Instagram, what if I had never made a second account, what if I had never joined the group chat, what if we had never been shipped, what if I had never admitted that I actually liked you when you asked me? 
          </p>
          <p>
            But I’m so glad I did those things. I would go through everything that has happened to me again if I knew you were waiting for me. I’m so grateful to have you in my life. I’m the luckiest person ever!
          </p>
          <p className="font-display italic text-2xl text-[#7A5C61] pt-12 text-center border-t border-[#D4AF37]/20 uppercase tracking-widest">
            Forever yours, <br />
            <span className="text-3xl font-black mt-2 inline-block">praneeth</span>
          </p>
        </motion.div>
      </div>
    </motion.div>

    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onReturn}
      className="mt-16 bg-[#7A5C61] text-white font-body font-bold px-12 py-4 rounded-full text-xs tracking-[0.3em] uppercase shadow-2xl z-30 transition-all"
    >
      Return to our world
    </motion.button>
  </motion.div>
);

export default LoveLetterPage;


