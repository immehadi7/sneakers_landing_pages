import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ColorPicker from './ColorPicker';

import shoe1 from '../../assets/irene-kredenets-dwKiHoqqxk8-unsplash-removebg-preview.png';
import shoe2 from '../../assets/taylor-smith-aDZ5YIuedQg-unsplash-removebg-preview.png';
import shoe3 from '../../assets/ryan-plomp-jvoZ-Aux9aw-unsplash-removebg-preview.png';
import shoe4 from '../../assets/artem-bondarchuk-XPBYi4K8vFI-unsplash-Photoroom.png';

const shoesData = [
  { label: "Edition 1", name: "AIR MAX 720", price: "$180", hex: "#e8ff00", shoe: shoe1, glow: "rgba(232, 255, 0, 0.4)" },
  { label: "Edition 2", name: "AIR FORCE 1", price: "$130", hex: "#ff2d20", shoe: shoe2, glow: "rgba(255, 45, 32, 0.4)" },
  { label: "Edition 3", name: "PEGASUS 39", price: "$140", hex: "#2a2a4a", shoe: shoe3, glow: "rgba(100, 100, 255, 0.3)" },
  { label: "Edition 4", name: "REACT LITE", price: "$160", hex: "#f5f5f5", shoe: shoe4, glow: "rgba(255, 255, 255, 0.3)" },
];

export default function Hero() {
  const [active, setActive] = useState(shoesData[0]);

  return (
    <>
      <section className="min-h-[100vh] md:min-h-screen bg-[#0a0a0a] flex flex-col md:flex-row items-center relative overflow-hidden px-6 md:px-16 pt-32 pb-20 md:py-0 w-full">
        
        {/* Dynamic Glow Background */}
        <div 
          className="absolute inset-0 transition-colors duration-1000 ease-out opacity-30 md:opacity-20" 
          style={{ background: `radial-gradient(circle at center md:75% 50%, ${active.glow}, transparent 70%)` }}
        />

        <div className="w-full md:w-1/2 z-10 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="w-8 md:w-12 h-[2px] bg-accent"></span>
            <span className="text-accent text-[10px] md:text-sm tracking-[0.4em] uppercase font-bold">
              New Drop 2024
            </span>
          </motion.div>
          
          <AnimatePresence mode="wait">
            <motion.h1 
              key={active.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-[60px] md:text-[100px] lg:text-[120px] font-black leading-[0.85] uppercase text-white font-display break-words"
            >
              {active.name.split(' ').map((word, i, arr) => (
                <React.Fragment key={i}>
                  {i === arr.length - 1 ? (
                    <span style={{ color: active.hex }}>{word}</span>
                  ) : (
                    <>{word}<br/></>
                  )}
                </React.Fragment>
              ))}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
             <motion.p 
               key={active.price}
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="text-white text-3xl md:text-4xl font-black font-display tracking-widest mt-6"
             >
               {active.price}
             </motion.p>
          </AnimatePresence>
          
          <p className="text-[#a0a0a0] mt-6 max-w-xl text-sm md:text-lg leading-relaxed">
            Engineered for the street. Built to outlast. Elevate your performance with the revolutionary 360° air cushion technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full md:w-auto">
            <button className="bg-white text-black font-extrabold px-8 py-4 uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:bg-gray-200 transition-colors text-xs flex items-center justify-center gap-3 w-full sm:w-auto">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              Add To Cart
            </button>
            <button className="border border-white/20 text-white font-bold px-8 py-4 uppercase tracking-[0.2em] hover:bg-white/5 transition-colors text-xs text-center w-full sm:w-auto">
              Explore Model
            </button>
          </div>
          
          <div className="mt-12">
            <p className="text-[10px] text-[#666] uppercase tracking-[0.2em] mb-4 font-bold">Select Colorway</p>
            <ColorPicker colors={shoesData} active={active} setActive={setActive} />
          </div>
        </div>

        {/* Floating Shoe Area */}
        <div className="md:absolute right-0 top-1/2 md:-translate-y-1/2 w-full md:w-[55%] lg:w-[60%] z-20 pointer-events-none mt-16 md:mt-0 flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.shoe}
              src={active.shoe}
              alt={active.name}
              className="w-full max-w-[320px] md:max-w-[600px] h-auto object-contain drop-shadow-2xl"
              style={{ filter: `drop-shadow(0 40px 60px ${active.glow})` }}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: [0, -15, 0] }}
              exit={{ opacity: 0, x: -50, scale: 0.9, transition: { duration: 0.3 } }}
              transition={{ 
                duration: 0.6, 
                ease: "easeOut",
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            />
          </AnimatePresence>
        </div>
      </section>

      {/* Enhanced Stats Bar */}
      <div className="w-full bg-[#111] py-8 md:py-10 flex border-y border-white/5 px-6 md:px-16 overflow-x-auto scroolbar-hide">
        <div className="flex w-full flex-col md:flex-row md:grid md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/5 max-w-[1400px] mx-auto gap-8 md:gap-0">
          {[
            { val: "360°", label: "Max Air Cushioning", detail: "Ultimate comfort" },
            { val: "42+",  label: "Unique Colorways", detail: "Customize your style" },
            { val: "4.9★", label: "Customer Rating", detail: "Based on 12k+ reviews" },
          ].map(s => (
            <div key={s.label} className="flex-1 text-center md:text-left md:px-12 pt-6 md:pt-0 first:pt-0">
              <p className="text-accent text-3xl md:text-5xl font-black font-display pointer-events-none">{s.val}</p>
              <p className="text-white text-xs md:text-sm uppercase tracking-widest mt-3 font-bold">{s.label}</p>
              <p className="text-[#666] text-xs mt-1">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
