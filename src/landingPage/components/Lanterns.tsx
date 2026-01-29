import { motion } from 'framer-motion';

const lanternData = Array.from({ length: 20 }).map((_, index) => ({
  uniqueId: index,
  leftPosition: Math.random() * 100,
  scaleFactor: 0.5 + Math.random() * 0.4,
  floatDuration: 15 + Math.random() * 10,
  startDelay: Math.random() * 10,
}));

export default function Lanterns() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 h-screen w-full">
      {lanternData.map((item) => (
        <motion.div
          key={item.uniqueId}
          initial={{ y: "10vh", opacity: 0 }}
          animate={{ 
            y: "-120vh", 
            opacity: [0, 1, 1, 0], 
            x: [0, Math.sin(item.uniqueId) * 30, 0] 
          }} 
          transition={{ 
            duration: item.floatDuration, 
            repeat: Infinity, 
            delay: item.startDelay,
            ease: "linear"
          }}
          style={{ 
            left: `${item.leftPosition}%`,
            scale: item.scaleFactor,
          }}
          className="absolute bottom-0 will-change-transform"
        >
          <div className="relative">
             <div className="w-8 h-10 bg-gradient-to-b from-orange-200 via-orange-400 to-red-500 rounded-t-xl rounded-b-lg opacity-90 shadow-[0_0_20px_rgba(255,165,0,0.6)]" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-orange-500/20 blur-2xl rounded-full" />
             <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-2 border-t border-l border-r border-orange-200/50 rounded-t-full" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}