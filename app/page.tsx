"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import Contact from "@/components/Contact";

// 🌌 Restored the dynamic background for mouse tracking/stars
const Background = dynamic(() => import("@/components/Background"), { ssr: false });

export default function Home() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-black text-white min-h-screen md:h-screen md:overflow-y-scroll md:snap-y md:snap-mandatory scroll-smooth overflow-x-hidden">

  <Background />
  <Navbar />

  <div className="md:snap-start md:min-h-screen flex flex-col justify-center">
    <Hero />
  </div>

  <div className="md:snap-start md:min-h-screen flex flex-col justify-center">
    <About />
  </div>

  <div className="md:snap-start md:min-h-screen flex flex-col justify-center">
    <Projects />
  </div>

  <div className="md:snap-start md:min-h-screen flex flex-col justify-center">
    <Skills />
  </div>

  <div className="md:snap-start md:min-h-screen flex flex-col justify-center">
    <Contact />
  </div>

</main>
  );
}