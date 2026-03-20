/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Moon, Star, Sparkles } from 'lucide-react';

const pages = [
  {
    id: 1,
    title: "Eid Mubarak",
    subtitle: "1447 Hijriah",
    content: "Selamat Hari Raya Idul Fitri",
    description: "Kembali ke fitrah, mensucikan hati dalam balutan kerinduan yang mendalam.",
    bg: "bg-black",
    accent: "text-white"
  },
  {
    id: 2,
    title: "Ketulusan",
    subtitle: "Forgiveness",
    content: "Mohon Maaf Lahir & Batin",
    description: "Setiap khilaf adalah pelajaran, setiap maaf adalah jembatan menuju kedamaian yang abadi.",
    bg: "bg-white",
    accent: "text-black"
  },
  {
    id: 3,
    title: "Harapan",
    subtitle: "New Beginnings",
    content: "Taqabbalallahu Minna Wa Minkum",
    description: "Semoga amal ibadah kita diterima dan menjadi cahaya di setiap langkah masa depan.",
    bg: "bg-black",
    accent: "text-white"
  },
  {
    id: 4,
    title: "Realitas",
    subtitle: "System Status",
    content: "THR: Tiba-tiba Habis Rata",
    description: "Error 404: Saldo tidak ditemukan. Mohon tetap tenang, ini adalah ujian kesabaran tingkat dewa.",
    bg: "bg-white",
    accent: "text-black"
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const next = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const current = pages[currentPage];
  const isDark = current.bg === "bg-black";

  return (
    <main className={`relative h-screen w-full transition-colors duration-1000 ease-in-out ${current.bg} flex flex-col items-center justify-center overflow-hidden`}>
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-10 left-10 opacity-20 ${isDark ? 'text-white' : 'text-black'}`}>
          <Moon size={120} strokeWidth={0.5} />
        </div>
        <div className={`absolute bottom-20 right-10 opacity-10 ${isDark ? 'text-white' : 'text-black'}`}>
          <Star size={200} strokeWidth={0.2} />
        </div>
        <div className="absolute top-1/4 right-1/4 opacity-5">
           <Sparkles size={300} strokeWidth={0.1} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-4xl px-8 text-center"
        >
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 0.6, letterSpacing: "0.2em" }}
            className={`block font-sans text-xs uppercase mb-4 ${current.accent}`}
          >
            {current.subtitle}
          </motion.span>

          <h1 className={`font-serif text-6xl md:text-8xl lg:text-9xl mb-8 leading-tight ${current.accent}`}>
            {current.content}
          </h1>

          <div className={`h-px w-24 mx-auto mb-8 ${isDark ? 'bg-white/20' : 'bg-black/20'}`} />

          <p className={`font-sans font-light text-lg md:text-xl max-w-xl mx-auto leading-relaxed opacity-80 ${current.accent}`}>
            {current.description}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="fixed bottom-12 left-0 right-0 z-20 flex justify-center items-center gap-12">
        <button
          onClick={prev}
          disabled={currentPage === 0}
          className={`group flex items-center gap-2 transition-all duration-300 ${currentPage === 0 ? 'opacity-0 pointer-events-none' : 'opacity-60 hover:opacity-100'} ${current.accent}`}
        >
          <div className={`p-2 rounded-full border ${isDark ? 'border-white/20 group-hover:bg-white group-hover:text-black' : 'border-black/20 group-hover:bg-black group-hover:text-white'} transition-colors`}>
            <ChevronLeft size={20} />
          </div>
          <span className="font-sans text-sm uppercase tracking-widest">Kembali</span>
        </button>

        <div className="flex gap-2">
          {pages.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1 transition-all duration-500 rounded-full ${idx === currentPage ? `w-8 ${isDark ? 'bg-white' : 'bg-black'}` : `w-2 ${isDark ? 'bg-white/20' : 'bg-black/20'}`}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={currentPage === pages.length - 1}
          className={`group flex items-center gap-2 transition-all duration-300 ${currentPage === pages.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-60 hover:opacity-100'} ${current.accent}`}
        >
          <span className="font-sans text-sm uppercase tracking-widest">Lanjut</span>
          <div className={`p-2 rounded-full border ${isDark ? 'border-white/20 group-hover:bg-white group-hover:text-black' : 'border-black/20 group-hover:bg-black group-hover:text-white'} transition-colors`}>
            <ChevronRight size={20} />
          </div>
        </button>
      </div>

      {/* Page Number Indicator (Vertical Rail) */}
      <div className={`fixed right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4 ${current.accent} opacity-30`}>
        <span className="font-serif italic text-sm">0{currentPage + 1}</span>
        <div className={`w-px h-24 ${isDark ? 'bg-white' : 'bg-black'}`} />
        <span className="font-serif italic text-sm">0{pages.length}</span>
      </div>
    </main>
  );
}
