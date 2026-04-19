import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="px-8 md:px-16 py-32 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="max-w-[700px] mx-auto text-center relative z-10">
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center items-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-accent"></span>
            <span className="text-accent text-xs tracking-[0.4em] uppercase font-bold">Get In Touch</span>
            <span className="w-8 h-[1px] bg-accent"></span>
          </div>

          <h2 className="text-white text-4xl md:text-6xl font-black uppercase font-display mb-6">
            Have a question?
          </h2>
          <p className="text-[#888888] text-sm md:text-base mb-12">
            Whether you're curious about sizing, restocks, or partnerships, drop us a line below and our dedicated team will get back to you within 24 hours.
          </p>
        </motion.div>

        {/* Minimal Form Box */}
        <motion.form 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={(e) => e.preventDefault()}
          className="bg-[#111111] p-8 md:p-12 rounded-3xl border border-white/5 text-left relative shadow-2xl"
        >
          {/* Form Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none"></div>

          <div className="mb-6 relative z-10">
            <label className="block text-[#666] text-xs font-bold uppercase tracking-[0.2em] mb-2">
              Email Address
            </label>
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-white/40 transition-colors text-sm"
              required
            />
          </div>

          <div className="mb-8 relative z-10">
            <label className="block text-[#666] text-xs font-bold uppercase tracking-[0.2em] mb-2">
              Your Message
            </label>
            <textarea 
              rows="4"
              placeholder="How can we help?"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-white/40 transition-colors text-sm resize-none"
              required
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-white text-black font-extrabold uppercase tracking-[0.2em] py-4 rounded-lg hover:bg-gray-200 transition-colors text-sm relative z-10"
          >
            Submit Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
