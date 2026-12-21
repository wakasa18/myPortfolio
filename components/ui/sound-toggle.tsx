"use client";

import { useEffect, useRef, useState } from "react";
import { playSound, setHidden, setSound } from "@/app/lib/sound";
import "./sound-toggle.css";

const KEY = "sound";
const TARGETS = "a[href], button, summary, [role='button'], [role='tab']";

export function SoundToggle() {
  const [on, setOn] = useState(false);
  const onRef = useRef(false);

  const change = (value: boolean, remember = true) => {
    onRef.current = value;
    setOn(value);
    if (remember) try { window.localStorage.setItem(KEY, value ? "on" : "off"); } catch { /* storage can be blocked */ }
    void setSound(value).then(() => { if (value) playSound("on"); });
  };

  useEffect(() => {
    let wanted = false;
    try { wanted = window.localStorage.getItem(KEY) === "on"; } catch { /* ignore */ }

    const find = (node: EventTarget | null) => (node instanceof Element ? node.closest(TARGETS) : null);
    const onClick = (event: MouseEvent) => {
      const el = find(event.target);
      if (el?.matches(".sound-toggle")) { wanted = false; return; }
      // Browsers only allow audio after an interaction, so a saved "on" resumes at the first click.
      if (wanted && !onRef.current) { wanted = false; change(true, false); return; }
      if (el) playSound(el.getAttribute("href")?.startsWith("#") ? "whoosh" : "click");
    };
    const onOver = (event: PointerEvent) => {
      const el = find(event.target);
      if (event.pointerType === "mouse" && el && !el.contains(event.relatedTarget as Node | null)) playSound("hover");
    };
    const onVisibility = () => setHidden(document.hidden);

    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("visibilitychange", onVisibility);
      void setSound(false);
    };
  }, []);

  return <button type="button" className="sound-toggle" aria-pressed={on} aria-label="Music and sound effects" onClick={() => change(!on)}>
    <span className="sound-bars" aria-hidden="true"><i /><i /><i /></span>
    {on ? "Sound on" : "Sound off"}
  </button>;
}
