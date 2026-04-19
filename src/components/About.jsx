import React from 'react';
import { motion } from 'framer-motion';
import imgAbout from '../../assets/joshua-diaz-TnSnWswm74M-unsplash-removebg-preview.png';

export default function About() {
  return (
    <section id="about" className="px-6 md:px-16 py-24 md:py-32 bg-[#050505] relative w-full overflow-hidden">
      
      {/* Decorative large text - scaled down to fix mobile overflow */}
      <div className="absolute top-[10%] right-[-10%] opacity-[0.02] font-display font-black text-[10rem] md:text-[20rem] leading-none pointer-events-none whitespace-nowrap z-0">
        LEGACY
      </div>

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16 relative z-10 w-full">
        
        {/* Left Image Side bound safely */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 relative flex justify-center py-10"
        >
          <div className="absolute inset-0 bg-white/5 blur-[80px] rounded-full w-[80%] h-[80%] self-center mx-auto"></div>
          <img 
            src={imgAbout} 
            alt="Sneaker Concept" 
            className="w-full max-w-[400px] object-contain drop-shadow-[0_40px_60px_rgba(255,255,255,0.1)] relative z-10"
          />
        </motion.div>

        {/* Right Text Side */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 md:w-12 h-[1px] bg-white/40"></span>
            <span className="text-white/40 text-xs tracking-[0.4em] uppercase font-bold">The Story</span>
          </div>
          
          <h2 className="text-white text-4xl md:text-6xl font-black uppercase font-display leading-[0.9] mb-6 md:mb-8">
            More than just <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#666]">a sneaker.</span>
          </h2>
          
          <p className="text-[#a0a0a0] mb-4 leading-relaxed w-full max-w-lg text-sm md:text-base">
            We believe that footwear should bridge the gap between cutting-edge performance and striking street aesthetics. Designed for those who refuse to compromise, every silhouette is precision-engineered to propel you forward.
          </p>
          <p className="text-[#a0a0a0] mb-8 leading-relaxed w-full max-w-lg text-sm md:text-base">
            It's not just about what you wear, but where it takes you. Our materials are sustainably sourced and crafted with a relentless attention to detail, ensuring that your legacy lasts as long as ours.
          </p>

          <button className="text-white uppercase text-xs tracking-[0.2em] font-bold border border-white/20 px-8 py-4 hover:bg-white hover:text-black transition-colors rounded-sm w-full md:w-auto text-center cursor-pointer">
            Discover Origins
          </button>
        </motion.div>
      </div>
    </section>
  );
}
