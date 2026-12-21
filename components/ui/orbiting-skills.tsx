"use client";

/* "Orbiting Skills" (21st.dev, @olovajs), adapted: Sean's tools, phone sizing and the page's motion pause. */
import { memo, useEffect, useRef, useState } from "react";
import { logos } from "./toolkit";

interface SkillConfig { id: keyof typeof logos; label: string; orbitRadius: number; size: number; speed: number; phaseShift: number; }

const third = (2 * Math.PI) / 3;
const inner = { orbitRadius: 100, speed: 0.35 };
const outer = { orbitRadius: 180, speed: -0.2 };
const skillsConfig: SkillConfig[] = [
  { id: "html", label: "HTML5", size: 40, phaseShift: 0, ...inner },
  { id: "css", label: "CSS3", size: 45, phaseShift: third, ...inner },
  { id: "javascript", label: "JavaScript", size: 40, phaseShift: 2 * third, ...inner },
  { id: "php", label: "PHP", size: 50, phaseShift: 0, ...outer },
  { id: "codeigniter", label: "CodeIgniter 4", size: 45, phaseShift: third, ...outer },
  { id: "mysql", label: "MySQL", size: 45, phaseShift: 2 * third, ...outer },
];

const OrbitingSkill = memo(function OrbitingSkill({ config, angle }: { config: SkillConfig; angle: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, id, label } = config;
  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return <div className="absolute top-1/2 left-1/2" style={{ width: size, height: size, transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`, zIndex: isHovered ? 20 : 10 }} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
    <div className={`relative w-full h-full box-border p-2.5 rounded-full border border-solid flex items-center justify-center transition-all duration-300 ${isHovered ? "scale-125 bg-[#bec8ff] border-[#bec8ff] text-[#0b1120] shadow-[0_0_28px_#bec8ff80]" : "bg-[#0b1120] border-[#2d3b59] text-[#bec8ff]"}`}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d={logos[id]} /></svg>
      {isHovered && <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#253658] text-[11px] tracking-wide text-[#eef2ff] [font-family:var(--body)] whitespace-nowrap pointer-events-none">{label}</div>}
    </div>
  </div>;
});

const OrbitPath = memo(function OrbitPath({ radius, dashed = false }: { radius: number; dashed?: boolean }) {
  return <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" style={{ width: radius * 2, height: radius * 2, border: `1px ${dashed ? "dashed" : "solid"} #bec8ff33`, boxShadow: "inset 0 0 40px #bec8ff14" }} />;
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

  // Full size near the middle of the screen, smaller and fainter as it scrolls away.
  useEffect(() => {
    const node = ref.current;
    const stage = node?.firstElementChild as HTMLElement | null;
    if (!node || !stage) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2) / ((window.innerHeight + rect.height) / 2);
      const away = node.closest('[data-motion="paused"]') ? 0 : Math.min(Math.max((distance - 0.15) / 0.75, 0), 1);
      stage.style.scale = String(1 - 0.6 * away);
      stage.style.opacity = String(1 - 0.5 * away);
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  // Decorative: the Toolkit lists the same tools as text.
  return <div ref={ref} aria-hidden="true" className="w-full flex justify-center mt-14">
    <div className="relative w-[420px] h-[420px] shrink-0 flex items-center justify-center max-[460px]:[zoom:0.72]" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="absolute w-56 h-56 rounded-full blur-2xl bg-[radial-gradient(circle,#bec8ff26,transparent_70%)]" />
      <div className="relative z-10 w-20 h-20 box-border rounded-full flex items-center justify-center border border-solid border-[#2d3b59] bg-[#253658] text-[#bec8ff] shadow-[0_0_40px_#bec8ff33]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="w-9 h-9" style={{ transform: `rotate(${time * 7}deg)` }}><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" /></svg>
      </div>
      <OrbitPath radius={100} />
      <OrbitPath radius={180} dashed />
      {skillsConfig.map(config => <OrbitingSkill key={config.id} config={config} angle={time * config.speed + config.phaseShift} />)}
    </div>
  </div>;
}
