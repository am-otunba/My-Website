"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const projects = [
  {
    title: "Kashimaawoo",
    image: "/kashimaawoo.png", 
    live: "https://kashimaawoo.com",
    github: "https://github.com/am-otunba/laycon-album-site",
    description: "Music rollout experience",
    tech: ["Next.js", "Tailwind", "GSAP"],
  },
  {
    title: "Waitlist website",
    image: "/buyveta.png",
    live: "buyveta.com",
    github: "#",
    description: "Waitlist landing page for a fintech startup",
    tech: ["Next.js", "Tailwind", "TypeScript"],
  },
  {
    title: "Netflix-clone",
    image: "/netflix-clone.png",
    live: "https://netflix-clone-f954f.web.app/",
    github: "https://github.com/am-otunba/Netflix-clone",
    description: "A netflix clone built with a sleek UI",
    tech: ["React", "Express", "Redux", "Firebase"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 pt-4 md:pt-6 pb-4 md:pb-20 flex flex-col justify-center px-0 md:px-16 overflow-hidden">
      
      {/* Title - Added padding on mobile to align with the cards */}
      <div className="flex items-center gap-4 mb-10 md:mb-12 px-6 md:px-0">
        <h2 className="text-3xl md:text-5xl font-mono text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] whitespace-nowrap">
          &gt; Selected_Works
        </h2>
      </div>

      {/* MOBILE: Horizontal Scroll with Snapping
          DESKTOP: Standard Grid
      */}
      <div className="
        flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 pb-8
        md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-10 md:px-0 md:overflow-visible
        scrollbar-hide
      ">
        {projects.map((project, i) => (
          <div key={i} className="min-w-[85vw] md:min-w-0 snap-center">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
      
      {/* Swipe Hint for Mobile */}
      <p className="md:hidden text-center text-gray-500 font-mono text-[10px] animate-pulse">
        swipe_to_explore ➜
      </p>
    </section>
  );
}

function ProjectCard({ project, index }: any) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        rotateY: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : rotateY, 
        rotateX: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : rotateX, 
        transformStyle: "preserve-3d" 
      }}
      className="relative group h-[450px] md:h-[500px] w-full cursor-pointer"
    >
      {/* Corner Accents */}
      <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-500 z-20" />
      <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-500 z-20" />

      <div className="relative h-full w-full rounded-2xl overflow-hidden bg-gray-900 border border-white/10 group-hover:border-cyan-500/50 transition-all duration-500 shadow-2xl">
        
        {/* Background Image */}
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-40 md:opacity-60 group-hover:scale-110 group-hover:opacity-30 transition-all duration-700"
        />

        {/* Cyber Scanning Line */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent h-[20%] w-full -translate-y-full group-hover:animate-[scan_2s_linear_infinite] pointer-events-none" />

        {/* Content */}
        <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end bg-gradient-to-t from-black via-black/60 to-transparent">
          <div className="transform translate-z-20">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            
            <p className="text-gray-300 text-sm mb-6 line-clamp-3 leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t: string) => (
                <span key={t} className="text-[9px] font-mono px-2 py-1 bg-white/5 border border-white/10 text-gray-400 rounded uppercase">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.live}
                className="flex-1 text-center text-[10px] font-mono font-bold tracking-widest uppercase py-3 bg-cyan-500 text-black hover:bg-white transition-all rounded-sm"
              >
                Launch
              </a>
              <a
                href={project.github}
                className="flex-1 text-center text-[10px] font-mono tracking-widest uppercase py-3 border border-white/20 hover:bg-white/10 transition-all rounded-sm text-white"
              >
                Repo
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}