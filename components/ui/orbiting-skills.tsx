"use client";

/* "Orbiting Skills" (21st.dev, @olovajs), adapted: Sean's tools, phone sizing and the page's motion pause. */
import { memo, useEffect, useRef, useState } from "react";
import { logos } from "./toolkit";

type GlowColor = "cyan" | "purple";
interface SkillConfig { id: keyof typeof logos; label: string; color: string; orbitRadius: number; size: number; speed: number; phaseShift: number; }

const third = (2 * Math.PI) / 3;
const inner = { orbitRadius: 100, speed: 1 };
const outer = { orbitRadius: 180, speed: -0.6 };
const skillsConfig: SkillConfig[] = [
  { id: "html", label: "HTML5", color: "#E34F26", size: 40, phaseShift: 0, ...inner },
  { id: "css", label: "CSS3", color: "#3B9EE5", size: 45, phaseShift: third, ...inner },
  { id: "javascript", label: "JavaScript", color: "#F7DF1E", size: 40, phaseShift: 2 * third, ...inner },
  { id: "php", label: "PHP", color: "#8892BF", size: 50, phaseShift: 0, ...outer },
  { id: "codeigniter", label: "CodeIgniter 4", color: "#EF4223", size: 45, phaseShift: third, ...outer },
  { id: "mysql", label: "MySQL", color: "#5DA9C9", size: 45, phaseShift: 2 * third, ...outer },
];

const OrbitingSkill = memo(function OrbitingSkill({ config, angle }: { config: SkillConfig; angle: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, id, label, color } = config;
  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return <div className="absolute top-1/2 left-1/2" style={{ width: size, height: size, transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`, zIndex: isHovered ? 20 : 10 }} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
    <div className={`relative w-full h-full box-border p-2 rounded-full bg-gray-800/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${isHovered ? "scale-125" : "shadow-lg"}`} style={{ color, boxShadow: isHovered ? `0 0 30px ${color}66, 0 0 60px ${color}33` : undefined }}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d={logos[id]} /></svg>
      {isHovered && <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900/95 rounded text-xs text-white whitespace-nowrap pointer-events-none">{label}</div>}
    </div>
  </div>;
});

const GlowingOrbitPath = memo(function GlowingOrbitPath({ radius, glowColor, animationDelay = 0 }: { radius: number; glowColor: GlowColor; animationDelay?: number }) {
  const rgb = glowColor === "cyan" ? "6,182,212" : "147,51,234";
  return <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" style={{ width: radius * 2, height: radius * 2 }}>
    <div className="absolute inset-0 rounded-full animate-pulse motion-reduce:animate-none" style={{ background: `radial-gradient(circle, transparent 30%, rgba(${rgb},.2) 70%, rgba(${rgb},.4) 100%)`, boxShadow: `0 0 60px rgba(${rgb},.4), inset 0 0 60px rgba(${rgb},.2)`, animationDelay: `${animationDelay}s` }} />
    <div className="absolute inset-0 rounded-full" style={{ border: `1px solid rgba(${rgb},.3)`, boxShadow: `inset 0 0 20px rgba(${rgb},.2)` }} />
  </div>;
});

export default function OrbitingSkills() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;
    let frame = 0;
    let last = performance.now();
    const animate = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      // The page marks itself paused for the motion toggle and for reduced motion.
      if (!ref.current?.closest('[data-motion="paused"]')) setTime(previous => previous + delta);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isPaused]);

  // Decorative: the Toolkit lists the same tools as text.
  return <div ref={ref} aria-hidden="true" className="w-full flex justify-center mt-14">
    <div className="relative w-[420px] h-[420px] shrink-0 flex items-center justify-center max-[460px]:[zoom:0.72]" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 text-cyan-300 font-mono text-xl shadow-2xl">
        <div className="absolute inset-0 rounded-full bg-cyan-500/30 blur-xl animate-pulse motion-reduce:animate-none" />
        <span className="relative">{"</>"}</span>
      </div>
      <GlowingOrbitPath radius={100} glowColor="cyan" />
      <GlowingOrbitPath radius={180} glowColor="purple" animationDelay={1.5} />
      {skillsConfig.map(config => <OrbitingSkill key={config.id} config={config} angle={time * config.speed + config.phaseShift} />)}
    </div>
  </div>;
}
