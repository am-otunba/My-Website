"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";

const topRowSkills = [
  { Icon: FaReact, name: "React" },
  { Icon: SiNextdotjs, name: "Next.js" },
  { Icon: SiJavascript, name: "JavaScript" },
  { Icon: SiTypescript, name: "TypeScript" },
  { Icon: SiTailwindcss, name: "Tailwind CSS" },
  { Icon: FaHtml5, name: "HTML5" },
  { Icon: FaCss3Alt, name: "CSS3" },
];

const bottomRowSkills = [
  { Icon: FaNodeJs, name: "Node.js" },
  { Icon: SiExpress, name: "Express.js" },
  { Icon: SiMongodb, name: "MongoDB" },
  { Icon: SiPostgresql, name: "PostgreSQL" },
  { Icon: SiFirebase, name: "Firebase" },
  { Icon: FaGitAlt, name: "Git" },
];

const TechBadge = ({ Icon, name }: { Icon: any; name: string }) => (
  <motion.div 
    whileHover={{ scale: 1.05, backgroundColor: "rgba(6, 182, 212, 0.15)" }}
    className="flex items-center gap-1.5 md:gap-3 px-3 py-1.5 md:px-6 md:py-3 bg-white/5 border border-cyan-500/20 rounded-full backdrop-blur-sm cursor-default transition-colors"
  >
    <Icon className="text-lg md:text-3xl text-cyan-400" />
    <span className="text-[10px] md:text-base font-mono text-cyan-50 tracking-wide whitespace-nowrap">
      {name}
    </span>
  </motion.div>
);

export default function Skills() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    // Changed: Removed h-full, split py into pt and pb
    <section id="skills" className="relative z-10 w-full flex flex-col justify-center items-center px-4 md:px-16 overflow-hidden pt-4 md:pt-24 pb-8 md:pb-12">
      
      <h2 className="text-3xl md:text-5xl font-mono text-cyan-400 mb-10 md:mb-16 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] text-center">
        &gt; Tech_Stack
      </h2>

      <div 
        className="w-full max-w-7xl flex flex-col gap-4 md:gap-8 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
        }}
      >
        
        {/* Top Row */}
        <motion.div
          className="flex gap-2 md:gap-6 w-max"
          animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 40,
            ease: "linear",
          }}
        >
          {[...topRowSkills, ...topRowSkills].map((skill, i) => (
            <TechBadge key={`top-${i}`} Icon={skill.Icon} name={skill.name} />
          ))}
        </motion.div>

        {/* Bottom Row */}
        <motion.div
          className="flex gap-3 md:gap-6 w-max"
          animate={{ x: isPaused ? undefined : ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            duration: 35,
            ease: "linear",
          }}
        >
          {[...bottomRowSkills, ...bottomRowSkills].map((skill, i) => (
            <TechBadge key={`bottom-${i}`} Icon={skill.Icon} name={skill.name} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}