"use client";

import { useEffect, useState } from "react";

// Types out each role in turn. Without motion (or with one role) it stays static.
export default function TypeWriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let deleting = true;
    let current = words[0];
    let timer: number;

    function tick() {
      if (deleting) {
        if (current.length > 0) {
          current = current.slice(0, -1);
          setText(current);
          timer = window.setTimeout(tick, 35);
          return;
        }
        index = (index + 1) % words.length;
        deleting = false;
      }

      const target = words[index];
      if (current.length < target.length) {
        current = target.slice(0, current.length + 1);
        setText(current);
        timer = window.setTimeout(tick, 70);
        return;
      }

      deleting = true;
      timer = window.setTimeout(tick, 1800);
    }

    timer = window.setTimeout(tick, 1800);
    return () => window.clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="ml-0.5 text-accent">|</span>
      </span>
    </>
  );
}
