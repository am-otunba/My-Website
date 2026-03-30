"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const name = "KOLA AMOSUN";
  const [displayName, setDisplayName] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayName(name.slice(0, i));
      i++;
      if (i > name.length) {
        clearInterval(interval);
        setIsDone(true);
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-[80vh] md:min-h-screen flex flex-col items-center justify-center text-white px-4 md:px-0">
      
      {/* Code-Header Decoration */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-2 font-mono text-gray-600 text-[10px] md:text-sm"
      >
        <span>// Source: src/identity/main.tsx</span>
      </motion.div>

      <div className="flex flex-col items-center w-full">
        {/* The Main Typed Name */}
        <h1 className="text-3xl sm:text-4xl md:text-8xl font-mono tracking-tighter flex items-center justify-center">
          <span className="via-cyan-500">
            {displayName}
          </span>
          
          {/* Custom Blinking Cursor */}
          <motion.span
            animate={{ opacity: isDone ? [1, 0] : 1 }}
            transition={{ duration: 0.8,}}
            className={`inline-block w-[6px] md:w-[20px] h-[28px] md:h-[70px] bg-cyan-400 ml-1 md:ml-2 ${isDone ? 'opacity-50' : 'opacity-100'}`}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: isDone ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="mt-4 md:mt-6 font-mono text-cyan-500/80 text-xs md:text-lg tracking-[0.2em] md:tracking-[0.3em] uppercase text-center"
        >
          &lt;Full-Stack_Engineer /&gt;
        </motion.p>
      </div>

      {/* Action Buttons Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isDone ? 1 : 0, y: isDone ? 0 : 20 }}
        className="flex flex-col md:flex-row gap-4 md:gap-6 mt-12 md:mt-16 w-full md:w-auto max-w-[280px] md:max-w-none"
      >
        <button 
          className="w-full md:w-auto px-8 py-4 md:py-3 bg-cyan-500 text-black font-mono font-bold text-xs tracking-widest uppercase hover:bg-white transition-colors"
          style={{ clipPath: "polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)" }}
          onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
        >
          View_Projects
        </button>
        <a 
          href="/Kolawole Amosun_CV.pdf"
          download
          className="w-full md:w-auto px-8 py-4 md:py-3 border border-white/20 font-mono text-xs tracking-widest uppercase hover:bg-white/10 transition-colors"
          style={{ clipPath: "polygon(0 0, 90% 0, 100% 30%, 100% 100%, 10% 100%, 0 70%)" }}
        >
          Download_CV
        </a>
      </motion.div>
    </section>
  );
}