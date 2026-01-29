import { motion } from 'framer-motion';
import Lanterns from '../components/Lanterns';

export default function HeroSection() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative z-10 overflow-hidden">
      
      <Lanterns />

      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .5, ease: "easeOut" }}
        whileHover={{ 
          backgroundPosition: "0% 0", 
          scale: 1.02 
        }}
        className="text-shine cursor-default font-kanzuri text-[100px] md:text-[160px] leading-none drop-shadow-[0_4px_4px_rgba(0,0,0,1)] select-none relative z-10 text-center"
      >
        E-SUMMIT '26
      </motion.h1>

      <div className="mt-6 relative z-10 flex flex-col items-center group">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="font-lemon text-gold uppercase text-center text-3xl md:text-[60px] leading-tight font-medium tracking-wide drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]"
        >
          "Lighting Through Lanterns of Innovation"
        </motion.p>

        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "60%", opacity: 1 }} 
          transition={{ delay: 1.5, duration: 2, ease: "easeOut" }} 
          className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mt-4 shadow-[0_0_10px_#EAB640]"
        />
      </div>

      <svg className="hidden">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
        </filter>
      </svg>

    </div>
  );
}