"use client";

/* Adapted from "Text Blur Reveal" (21st.dev, @wensity), rebuilt in CSS so it needs no animation library. */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./blur-reveal.css";

export function BlurReveal({ text, start = 0 }: { text: string; start?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState("");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setState(entry.isIntersecting ? "is-in" : "is-waiting");
      if (entry.isIntersecting) observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} className={`blur-reveal ${state}`}>
    {text.split(" ").map((word, index) => <span key={index}>{index > 0 && " "}<i style={{ "--i": start + index } as CSSProperties}>{word}</i></span>)}
  </span>;
}
