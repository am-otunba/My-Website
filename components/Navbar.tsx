"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true); 
  
  const navItems = ["About", "Projects", "Skills", "Contact"];
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const showMenu = isDesktop ? isHovered : isOpen;

  return (
    <>
      <AnimatePresence>
        {!isDesktop && isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <motion.nav
        // 🛠️ FIX 1: Added `md:right-auto` to break the CSS tug-of-war
        className="fixed top-6 right-4 md:right-auto md:left-1/2 md:-translate-x-1/2 z-50 font-mono"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <motion.div
          ref={navRef}
          layout
          onMouseEnter={() => isDesktop && setIsHovered(true)}
          onMouseLeave={() => isDesktop && setIsHovered(false)}
          className={`
            relative flex items-center justify-start overflow-visible md:overflow-hidden w-max bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl
            ${
              showMenu
                ? "px-4 md:px-8 py-3 rounded-2xl"
                : "px-4 py-3 rounded-full"
            }
            transition-colors duration-300
          `}
        >
          {/* The "Logo" - Always Visible */}
          <motion.a
            layout
            href="/"
            onClick={(e) => {
              if (!isDesktop) {
                e.preventDefault();
                setIsOpen((prev) => !prev);
              }
            }}
            className="flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-white font-bold text-sm tracking-tighter">
              &lt;K /&gt;
            </span>
          </motion.a>

          {/* 🚀 The "Hidden" Menu - Slides out on Hover */}
          <AnimatePresence>
            {showMenu && (
              <motion.ul
                initial={{ opacity: 0, y: isDesktop ? 0 : 10, x: isDesktop ? 20 : 0 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, y: isDesktop ? 0 : 10, x: isDesktop ? 20 : 0 }}
                className="
                  absolute top-full right-0 mt-3
                  md:static md:mt-0 md:ml-8
                  flex flex-col md:flex-row
                  items-start md:items-center
                  /* 🛠️ FIX 3: Added `whitespace-nowrap` so text doesn't break while shrinking */
                  gap-4 md:gap-8 whitespace-nowrap
                  text-[10px] uppercase tracking-[0.2em] text-gray-400
                "
              >
                {navItems.map((item) => (
                  <motion.li
                    key={item}
                    whileHover={{ scale: 1.1, color: "#22d3ee" }}
                    className="transition-colors cursor-pointer"
                  >
                    <a 
                      href={`#${item.toLowerCase()}`}
                      onClick={() => !isDesktop && setIsOpen(false)}
                    >
                      {item}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.nav>
    </>
  );
}