/* Adapted from "Orbiting Skills" (21st.dev, @olovajs), rebuilt with CSS animation so it follows the page's motion pause. */
import type { CSSProperties } from "react";
import { logos } from "./toolkit";
import "./orbiting-skills.css";

const ORBITS = [
  { radius: 76, seconds: 18, direction: "normal", skills: [["html", "HTML", "#ff7a45"], ["css", "CSS", "#4db2ff"], ["javascript", "JavaScript", "#f7df1e"]] },
  { radius: 136, seconds: 30, direction: "reverse", skills: [["php", "PHP", "#a5b0f0"], ["codeigniter", "CodeIgniter 4", "#ff6a4d"], ["mysql", "MySQL", "#63c5e0"]] },
] as const;

export function OrbitingSkills() {
  // Decorative: the Toolkit below lists the same tools as text.
  return <div className="orbit" aria-hidden="true">
    <span className="orbit-core">{"</>"}</span>
    {ORBITS.map(orbit => <div key={orbit.radius} className="orbit-ring" style={{ "--r": `${orbit.radius}px`, "--t": `${orbit.seconds}s`, "--dir": orbit.direction, "--flip": orbit.direction === "reverse" ? -1 : 1 } as CSSProperties}>
      {orbit.skills.map(([key, label, color], index) => <span key={key} className="orbit-item" style={{ "--c": color, animationDelay: `${(-orbit.seconds * index) / orbit.skills.length}s` } as CSSProperties}>
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d={logos[key]} /></svg>
        <b>{label}</b>
      </span>)}
    </div>)}
  </div>;
}
