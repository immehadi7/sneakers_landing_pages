import React from 'react';
import ShoeCard from './ShoeCard';

import img1 from '../../assets/irene-kredenets-dwKiHoqqxk8-unsplash-removebg-preview.png';
import img2 from '../../assets/joshua-diaz-TnSnWswm74M-unsplash-removebg-preview.png';
import img3 from '../../assets/ryan-waring-164_6wVEHfI-unsplash-removebg-preview.png';

const shoes = [
  { 
    name: "Air Max 720 Volt", 
    price: "$180", 
    tag: "Best Seller", 
    img: img1,
    glow: "rgba(232, 255, 0, 0.4)" 
  },
  { 
    name: "React Infinity Flow", 
    price: "$160", 
    tag: "New", 
    img: img2,
    glow: "rgba(255, 100, 100, 0.4)"
  },
  { 
    name: "Zoom Pegasus Pro", 
    price: "$130", 
    tag: "Sale", 
    img: img3,
    glow: "rgba(100, 150, 255, 0.4)"
  },
];

export default function FeaturedGrid() {
  return (
    <section id="collection" className="px-6 md:px-16 py-24 md:py-32 bg-[#0a0a0a] w-full">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16">
          <div>
            <h2 className="text-[#666] text-xs md:text-sm uppercase tracking-[0.3em] mb-4 font-bold flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#666]"></span> Top Collection
            </h2>
            <h3 className="text-white text-4xl md:text-7xl font-black uppercase font-display leading-none">
              Featured Picks
            </h3>
          </div>
          <button className="hidden md:block border-b border-white pb-1 text-sm font-bold uppercase tracking-widest hover:text-accent hover:border-accent transition-colors">
            View All Shoes
          </button>
        </div>
        
        {/* Simple, robust, standard 3-column grid that won't break sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {shoes.map((shoe, idx) => (
             <ShoeCard key={idx} shoe={shoe} />
          ))}
        </div>
        
        <button className="md:hidden mt-10 w-full border border-white/20 py-4 text-xs font-bold uppercase tracking-widest text-center hover:bg-white hover:text-black transition-colors">
          View All Shoes
        </button>
      </div>
    </section>
  );
}
