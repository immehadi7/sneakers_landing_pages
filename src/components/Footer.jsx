import React from 'react';

const Logo = () => (
  <svg width="48" height="18" viewBox="0 0 100 35" fill="white" xmlns="http://www.w3.org/2000/svg" className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
    <path d="M26.463 32.335C24.037 33.627 21.055 34.22 17.65 34.072C13.23 33.879 9.387 31.954 6.257 28.324C3.126 24.694 1.107 19.827 0.231 13.916C-0.34 10.05 0.176 6.326 1.776 2.87L2.457 1.341L2.94 2.868C4.544 7.848 7.375 11.455 11.393 13.629C14.735 15.438 18.529 15.688 22.656 14.364L98.053 0.108L26.463 32.335Z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 md:px-12 py-8 bg-[#0a0a0a] flex flex-col md:flex-row items-center justify-between gap-6">
      <Logo />
      
      <p className="text-[#888888] text-xs font-bold tracking-widest uppercase">
        © 2024 Nike, Inc. All Rights Reserved.
      </p>
      
      <div className="flex gap-6">
        {['Instagram', 'Twitter', 'Facebook'].map(social => (
          <a key={social} href="#" className="text-[#888888] hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            {social}
          </a>
        ))}
      </div>
    </footer>
  );
}
