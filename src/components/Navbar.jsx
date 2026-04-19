import React from 'react';

const Logo = () => (
  <svg width="60" height="20" viewBox="0 0 100 35" fill="white" xmlns="http://www.w3.org/2000/svg" className="cursor-pointer">
    <path d="M26.463 32.335C24.037 33.627 21.055 34.22 17.65 34.072C13.23 33.879 9.387 31.954 6.257 28.324C3.126 24.694 1.107 19.827 0.231 13.916C-0.34 10.05 0.176 6.326 1.776 2.87L2.457 1.341L2.94 2.868C4.544 7.848 7.375 11.455 11.393 13.629C14.735 15.438 18.529 15.688 22.656 14.364L98.053 0.108L26.463 32.335Z" />
  </svg>
);

const NavLinks = () => (
  <div className="hidden md:flex gap-10 items-center text-xs font-bold uppercase tracking-[0.2em] text-[#888888]">
    <a href="#" className="text-white relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[2px] after:bg-accent">Home</a>
    <a href="#collection" className="hover:text-white transition-colors">Collection</a>
    <a href="#about" className="hover:text-white transition-colors">About</a>
    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
  </div>
);

const CartIcon = () => (
  <div className="relative cursor-pointer hover:scale-110 transition-transform">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
    <span className="absolute -top-2 -right-2 bg-accent text-black text-[10px] font-black w-[18px] h-[18px] flex items-center justify-center rounded-full">
      2
    </span>
  </div>
);

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 md:px-16 py-6 bg-[#0a0a0a]/90 backdrop-blur-lg border-b border-white/5">
      <Logo />
      <NavLinks />
      <CartIcon />
    </nav>
  );
}
