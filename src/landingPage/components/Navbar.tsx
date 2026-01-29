import { motion } from 'framer-motion';

const menuItems = ["Home", "About", "Events", "Speakers", "Workshops", "Sponsors", "Register"];

export default function Navbar() {
  return (
    <motion.div 
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-8 w-full flex justify-center z-50"
    >
      <div className="backdrop-blur-md bg-black/40 border border-gold/50 px-10 py-4 rounded-full shadow-[0_0_20px_rgba(234,182,64,0.2)]">
        <ul className="flex gap-8 items-center m-0 p-0 list-none">
          {menuItems.map((item) => (
            <li 
              key={item}
              className={`font-comfortaa uppercase text-xs tracking-widest cursor-pointer transition-all hover:scale-105 ${item === 'Register' ? 'text-gold font-bold' : 'text-gray-300 hover:text-white'}`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}