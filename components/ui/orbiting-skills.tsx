/* Adapted from "Orbiting Skills" (21st.dev, @olovajs), rebuilt with CSS animation so it follows the page's motion pause. */
import type { CSSProperties } from "react";
import { logos } from "./toolkit";
import "./orbiting-skills.css";

const ORBITS = [
  { radius: 76, seconds: 18, direction: "normal", skills: [["html", "HTML"], ["css", "CSS"], ["javascript", "JavaScript"]] },
  { radius: 136, seconds: 30, direction: "reverse", skills: [["php", "PHP"], ["codeigniter", "CodeIgniter 4"], ["mysql", "MySQL"]] },
] as const;

export function OrbitingSkills() {
  // Decorative: the Toolkit below lists the same tools as text.
  return <div className="orbit" aria-hidden="true">
    <span className="orbit-core">{"</>"}</span>
    {ORBITS.map(orbit => <div key={orbit.radius} className="orbit-ring" style={{ "--r": `${orbit.radius}px` } as CSSProperties}>
      {orbit.skills.map(([key, label], index) => <span key={key} className="orbit-item" title={label} style={{ animationDuration: `${orbit.seconds}s`, animationDirection: orbit.direction, animationDelay: `${(-orbit.seconds * index) / orbit.skills.length}s` }}>
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d={logos[key]} /></svg>
      </span>)}
    </div>)}
  </div>;
}
