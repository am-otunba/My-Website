"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function About() {
  return (
    <section id="about" className="relative w-full min-h-fit md:min-h-screen flex items-start md:items-center justify-center px-6 pt-0 pb-16 md:py-0 md:px-16 text-white overflow-hidden">
      
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-7xl w-full z-10">

        {/* 🔹 LEFT SIDE (TEXT) */}
        <div className="flex-1 text-center md:text-left">
          <motion.h2
            className="text-3xl md:text-5xl font-semibold mb-4 md:mb-6 font-mono text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            About Me
          </motion.h2>

          <motion.div
            className="space-y-4 md:space-y-6 text-gray-300 leading-relaxed max-w-2xl mx-auto md:mx-0 text-base md:text-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <p>
              My name is Kola, and I enjoy turning ideas into interactive digital experiences. I’m passionate about building products that are both visually engaging and technically sound.
            </p>

            <p>
              I graduated from Bowen University with a degree in Computer Science, where I developed a solid foundation in software development and real-world application design.
            </p>

            <p className="text-cyan-300 font-medium">
              I’m naturally curious and enjoy exploring new technologies, refining my craft, and building solutions that make digital experiences more seamless and meaningful.
            </p>
          </motion.div>
        </div>

        {/* 🔹 RIGHT SIDE (TERMINAL) - This is what hides on mobile */}
        <div className="hidden md:flex flex-1 justify-center items-center w-full">
          <Terminal />
        </div>

      </div>
    </section>
  );
}

// 💻 The Terminal Component (Keep this at the bottom of the same file)
function Terminal() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1000);
    const timer2 = setTimeout(() => setStep(2), 2200);
    const timer3 = setTimeout(() => setStep(3), 2600);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <motion.div
      className="w-full max-w-lg rounded-xl border border-white/10 bg-[#0d1117] backdrop-blur-md shadow-2xl overflow-hidden text-left"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-2 text-xs font-mono text-gray-500">kola@portfolio:~</span>
      </div>

      <div className="p-4 md:p-5 font-mono text-xs sm:text-sm md:text-base whitespace-pre-wrap overflow-x-auto">
        <div className="flex items-center text-gray-300">
          <span className="text-green-400 mr-2">➜</span>
          <span className="text-cyan-400 mr-2">~</span>
          {step >= 1 ? (
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "auto" }}
              className="overflow-hidden whitespace-nowrap border-r-2 border-transparent"
              transition={{ duration: 1, ease: "linear" }}
            >
              curl api.kola.dev/profile
            </motion.span>
          ) : (
            <span className="w-2 h-4 bg-gray-400 animate-pulse" />
          )}
        </div>

        {step === 2 && <div className="text-gray-500 mt-2">Fetching data...</div>}

        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-gray-300 min-w-max"
          >
            <span className="text-yellow-300">{`{`}</span><br />
            <span className="text-blue-400 ml-4">"name"</span>: <span className="text-green-300">"Kola"</span>,<br />
            <span className="text-blue-400 ml-4">"role"</span>: <span className="text-green-300">"Developer"</span>,<br />
            <span className="text-blue-400 ml-4">"alma_mater"</span>: <span className="text-green-300">"Bowen University"</span>,<br />
            <span className="text-yellow-300">{`}`}</span>
            <div className="flex items-center mt-4 text-gray-300">
              <span className="text-green-400 mr-2">➜</span>
              <span className="text-cyan-400 mr-2">~</span>
              <span className="w-2 h-4 bg-gray-400 animate-pulse" />
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}