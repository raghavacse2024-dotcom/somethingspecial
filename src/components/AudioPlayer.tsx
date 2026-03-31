import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Music } from "lucide-react";

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  // Daniel Caesar - Who Knows (glscfhJyZHo)
  const videoId = "glscfhJyZHo";

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // Send message to YouTube iframe API
    const command = isPlaying ? '{"event":"command","func":"pauseVideo","args":""}' : '{"event":"command","func":"playVideo","args":""}';
    playerRef.current?.contentWindow?.postMessage(command, "*");
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    const command = isMuted ? '{"event":"command","func":"unMute","args":""}' : '{"event":"command","func":"mute","args":""}';
    playerRef.current?.contentWindow?.postMessage(command, "*");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-3">
      {/* Hidden YouTube Player */}
      <iframe
        ref={playerRef}
        className="hidden"
        src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=0&controls=0&loop=1&playlist=${videoId}`}
        allow="autoplay"
      />

      {/* Floating Player Widget */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-full px-4 py-2 shadow-2xl flex items-center gap-3"
      >
        <div className="flex flex-col items-start mr-2">
          <div className="flex items-center gap-2">
            <motion.div
              animate={isPlaying ? { rotate: [0, 360] } : {}}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="text-[#7A5C61]"
            >
              <Music size={14} />
            </motion.div>
            <span className="text-[10px] font-display font-bold text-[#7A5C61] uppercase tracking-[0.1em]">Now Playing</span>
          </div>
          <span className="text-[11px] font-body font-semibold text-[#4a3225]">Who Knows — Daniel Caesar</span>
        </div>

        {/* Visualizer Bars */}
        <div className="flex items-end gap-[2px] h-3 mr-1">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="w-[3px] bg-[#E5C1CD] rounded-full"
              animate={isPlaying ? { height: [4, 12, 4] } : { height: 4 }}
              transition={{ 
                duration: 0.6 + i * 0.1, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 border-l border-[#E5C1CD]/30 pl-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            className="p-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            {isPlaying ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 6v12l10-6z" />
              </svg>
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMute}
            className="p-1.5 rounded-full text-[#7A5C61]/60 hover:text-[#7A5C61] transition-colors"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default AudioPlayer;
