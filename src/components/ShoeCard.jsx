import React from 'react';
import { motion } from 'framer-motion';

export default function ShoeCard({ shoe }) {
  return (
    <motion.div
      whileHover="hover"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
      }}
      className="relative bg-[#111] rounded-[2rem] p-6 md:p-8 flex flex-col border border-white/5 group shadow-lg w-full"
    >
      <div className="flex justify-between items-start w-full relative z-10">
        {shoe.tag ? (
          <span className="text-[10px] uppercase tracking-[0.2em] bg-white text-black px-4 py-2 rounded-full font-extrabold shadow-md">
            {shoe.tag}
          </span>
        ) : <div />}
        
        {/* Add to Cart small icon */}
        <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-black text-white transition-colors cursor-pointer border border-white/10 z-20">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      {/* Container forcing fixed aspect ratio bounds for image */}
      <div className="w-full h-[250px] md:h-[300px] mt-4 mb-4 relative flex items-center justify-center pointer-events-none">
        
        {/* Ambient Glow */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] opacity-0 group-hover:opacity-40 transition-opacity duration-700 blur-[50px] rounded-full z-0"
          style={{ background: shoe.glow }}
        ></div>

        <motion.img 
          variants={{
            hover: { y: -10, scale: 1.05, transition: { type: "spring", stiffness: 300 } }
          }}
          src={shoe.img} 
          alt={shoe.name}
          className="w-full h-full object-contain relative z-10 drop-shadow-[0_15px_20px_rgba(0,0,0,0.6)]" 
        />
      </div>

      <div className="mt-auto border-t border-white/10 pt-6 flex justify-between items-end relative z-10">
        <div className="pr-4">
          <p className="text-[#666] text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Nike Lineup</p>
          <p className="text-white font-bold text-lg md:text-xl leading-tight truncate">{shoe.name}</p>
        </div>
        <p className="text-white font-black text-2xl md:text-3xl font-display">{shoe.price}</p>
      </div>
    </motion.div>
  );
}
