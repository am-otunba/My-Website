"use client";

import { useEffect, useRef, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  intensity: number;
  twinkleOffset: number;
}

export default function Background() {
  const [stars, setStars] = useState<Star[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [isHero, setIsHero] = useState(true);

  // Track mouse (no state update = better performance)
  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Detect scroll position (Hero vs rest)
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsHero(window.scrollY < heroHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Generate stars (client only)
  useEffect(() => {
    const colors = ["#facc15", "#22d3ee", "#f472b6", "#a3e635", "#f87171"];

    const generatedStars = Array.from({ length: 180 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.01,
      vy: (Math.random() - 0.5) * 0.01,
      intensity: 0,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    setStars(generatedStars);
  }, []);

  const [, forceUpdate] = useState(0);

  // Animation loop
  useEffect(() => {
    if (stars.length === 0) return;

    let frame: number;
    let lastUpdate = 0;

    const animate = (time: number) => {
      const m = mouseRef.current;

      stars.forEach((star) => {
        // 🌊 Drift
        star.x += star.vx;
        star.y += star.vy;

        // Wrap
        if (star.x > 100) star.x = 0;
        if (star.x < 0) star.x = 100;
        if (star.y > 100) star.y = 0;
        if (star.y < 0) star.y = 100;

        let target = 0;

        // Only calculate mouse interaction in Hero
        if (isHero) {
          const px = (star.x / 100) * window.innerWidth;
          const py = (star.y / 100) * window.innerHeight;

          const dx = m.x - px;
          const dy = m.y - py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 180;
          target = Math.max(0, 1 - dist / maxDist);
        }

        // Twinkle everywhere
        const twinkle =
          (Math.sin(time * 0.002 + star.twinkleOffset) + 1) / 2;

        const finalTarget = isHero
          ? target + twinkle * 0.2
          : twinkle * 0.4;

        const speed = finalTarget > star.intensity ? 0.9 : 0.18;
        star.intensity += (finalTarget - star.intensity) * speed;
      });

      // Throttle re-render (~20fps)
      if (time - lastUpdate > 50) {
        forceUpdate((n) => n + 1);
        lastUpdate = time;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [stars, isHero]);

  return (
    <>
      {/* Grid */}
      <div
        className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Stars */}
      <div className="fixed inset-0 z-10 pointer-events-none will-change-transform">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size + star.intensity * 3,
              height: star.size + star.intensity * 3,
              backgroundColor: star.color,
              opacity: 0.2 + star.intensity,
              boxShadow:
                star.intensity > 0.15
                  ? `0 0 ${20 * star.intensity}px ${star.color}`
                  : "none",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>
    </>
  );
}