"use client";

/* Radial Orbital Timeline (21st.dev), adapted: portfolio theme, no extra packages, and a details panel under the orbit. */
import { useEffect, useRef, useState } from "react";
import { logos } from "./toolkit";

export interface SkillNode {
  id: string;
  logo: keyof typeof logos;
  title: string;
  area: string;
  summary: string;
  usedFor: string;
  relatedIds: string[];
}

// Edit this text to change what each node says when it is clicked.
const SKILLS: SkillNode[] = [
  { id: "php", logo: "php", title: "PHP", area: "Back end", summary: "The language behind the server side of my projects: it handles requests, applies the business rules and talks to the database.", usedFor: "Back-end features on the Pharxmaco Drugstore team project.", relatedIds: ["codeigniter", "mysql"] },
  { id: "codeigniter", logo: "codeigniter", title: "CodeIgniter 4", area: "Back-end framework", summary: "A lightweight PHP framework that keeps routes, controllers, models and views organised, so features stay easy to find and change.", usedFor: "Structuring the pharmacy system’s pages and data handling.", relatedIds: ["php", "mysql"] },
  { id: "mysql", logo: "mysql", title: "MySQL", area: "Database", summary: "The relational database that stores the system’s records and answers the queries behind each screen.", usedFor: "Storing and querying the data behind the pharmacy system.", relatedIds: ["php", "codeigniter"] },
  { id: "html", logo: "html", title: "HTML", area: "Front end", summary: "The structure of every page: headings, forms, tables and links, written so they work for keyboards and screen readers too.", usedFor: "The markup of the pages people use in the system.", relatedIds: ["css", "javascript"] },
  { id: "css", logo: "css", title: "CSS", area: "Front end", summary: "How the interface looks and adapts: layout, colour, spacing and responsive behaviour from phone to desktop.", usedFor: "Styling screens so they stay clear and usable at any size.", relatedIds: ["html", "javascript"] },
  { id: "javascript", logo: "javascript", title: "JavaScript", area: "Front end", summary: "Adds behaviour in the browser: updating the page without reloading, checking forms and reacting to what people do.", usedFor: "Interactive parts of the interface.", relatedIds: ["html", "css"] },
];

const RADIUS = 160;
const DEGREES_PER_SECOND = 8;

export default function RadialOrbitalTimeline({ timelineData = SKILLS }: { timelineData?: SkillNode[] }) {
  const [angle, setAngle] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const target = useRef<number | null>(null);
  const stopped = useRef(false);
  stopped.current = openId !== null || hovering;

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (target.current !== null) {
        // Glide the chosen node to the top by the shortest way round.
        setAngle(current => {
          const diff = ((target.current! - current + 540) % 360) - 180;
          if (Math.abs(diff) < 0.2) { const done = target.current!; target.current = null; return done; }
          return current + diff * 0.12;
        });
      } else if (!stopped.current && !wrapRef.current?.closest('[data-motion="paused"]')) {
        setAngle(current => (current + DEGREES_PER_SECOND * seconds) % 360);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Full size near the middle of the screen, smaller and fainter as it scrolls away.
  useEffect(() => {
    const node = wrapRef.current;
    const stage = node?.firstElementChild as HTMLElement | null;
    if (!node || !stage) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2) / ((window.innerHeight + rect.height) / 2);
      const away = node.closest('[data-motion="paused"]') ? 0 : Math.min(Math.max((distance - 0.15) / 0.75, 0), 1);
      stage.style.opacity = String(1 - 0.5 * away);
      stage.style.scale = String(1 - 0.6 * away);
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", request); window.removeEventListener("resize", request); };
  }, []);

  const select = (id: string) => {
    if (id === openId) { setOpenId(null); return; }
    setOpenId(id);
    target.current = (270 - (timelineData.findIndex(item => item.id === id) / timelineData.length) * 360 + 360) % 360;
  };
  const open = timelineData.find(item => item.id === openId);

  return <div ref={wrapRef} className="w-full flex flex-col items-center mt-14 px-4">
    <div className="relative w-[400px] h-[400px] shrink-0 max-[460px]:[zoom:0.8]" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onClick={event => { if (event.target === event.currentTarget) setOpenId(null); }}>
      <div className="absolute inset-0 m-auto w-72 h-72 rounded-full blur-2xl bg-[radial-gradient(circle,#bec8ff1f,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 m-auto rounded-full border border-dashed border-[#bec8ff33] pointer-events-none" style={{ width: RADIUS * 2, height: RADIUS * 2 }} />
      <div className="absolute inset-0 m-auto w-20 h-20 rounded-full flex items-center justify-center border border-solid border-[#2d3b59] bg-[#253658] text-[#bec8ff] shadow-[0_0_40px_#bec8ff33] pointer-events-none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="w-9 h-9" style={{ transform: `rotate(${angle * 0.8}deg)` }}><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" /></svg>
      </div>
      {timelineData.map((item, index) => {
        const radian = (((index / timelineData.length) * 360 + angle) * Math.PI) / 180;
        const isOpen = item.id === openId;
        const isRelated = !!open && open.relatedIds.includes(item.id);
        return <button key={item.id} type="button" aria-expanded={isOpen} aria-label={`${item.title}: what I use it for`} onClick={() => select(item.id)}
          className="absolute left-1/2 top-1/2 -ml-[22px] -mt-[22px] w-11 h-11 p-0 border-0 bg-transparent cursor-pointer text-[#bec8ff] focus-visible:outline-2 focus-visible:outline-[#bec8ff] focus-visible:outline-offset-4 rounded-full"
          style={{ transform: `translate(${RADIUS * Math.cos(radian)}px, ${RADIUS * Math.sin(radian)}px)`, zIndex: isOpen ? 200 : Math.round(100 + 50 * Math.sin(radian)), opacity: isOpen || isRelated ? 1 : 0.45 + 0.55 * ((1 + Math.sin(radian)) / 2) }}>
          <span className={`flex w-full h-full items-center justify-center rounded-full border border-solid p-2.5 box-border transition-all duration-300 ${isOpen ? "scale-125 bg-[#bec8ff] border-[#bec8ff] text-[#0b1120] shadow-[0_0_28px_#bec8ff80]" : isRelated ? "bg-[#253658] border-[#bec8ff] animate-pulse motion-reduce:animate-none" : "bg-[#0b1120] border-[#2d3b59]"}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full" aria-hidden="true"><path d={logos[item.logo]} /></svg>
          </span>
          <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap text-[11px] tracking-wide [font-family:var(--body)] ${isOpen ? "text-[#eef2ff]" : "text-[#b2bed6]"}`}>{item.title}</span>
        </button>;
      })}
    </div>

    <div role="region" aria-live="polite" className="w-full max-w-md min-h-[210px] mt-6 text-left">
      {open ? <div className="rounded-2xl border border-solid border-[#2d3b59] bg-[#0f182d]/90 p-5 backdrop-blur">
        <p className="m-0 text-[11px] uppercase tracking-[.14em] text-[#bec8ff] [font-family:var(--body)]">{open.area}</p>
        <h3 className="m-0 mt-1 text-2xl font-semibold text-[#eef2ff] [font-family:var(--display)]">{open.title}</h3>
        <p className="mt-3 mb-0 text-sm leading-relaxed text-[#b2bed6] [font-family:var(--body)]">{open.summary}</p>
        <p className="mt-3 mb-0 text-sm leading-relaxed text-[#eef2ff] [font-family:var(--body)]"><span className="text-[#bec8ff]">What it’s for: </span>{open.usedFor}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#b2bed6] [font-family:var(--body)]">
          Works with
          {open.relatedIds.map(id => <button key={id} type="button" onClick={() => select(id)} className="cursor-pointer rounded-full border border-solid border-[#2d3b59] bg-transparent px-3 py-1 text-xs text-[#bec8ff] hover:bg-[#253658]">{timelineData.find(item => item.id === id)?.title}</button>)}
        </div>
      </div> : <p className="m-0 mt-8 text-center text-sm text-[#b2bed6] [font-family:var(--body)]">Select a skill to see what I use it for.</p>}
    </div>
  </div>;
}
