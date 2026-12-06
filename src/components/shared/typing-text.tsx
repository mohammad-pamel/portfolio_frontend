
"use client";

import { useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  delay?: number;
}

export function TypingText({
  text,
  typingSpeed = 100,
  deletingSpeed = 50,
  delay = 1500,
}: TypingTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === text) {
      timeout = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
    } else {
      timeout = setTimeout(() => {
        setDisplayText((current) =>
          isDeleting
            ? current.slice(0, -1)
            : text.slice(0, current.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, text, typingSpeed, deletingSpeed, delay]);

  return (
    <span>
      {displayText}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-accent align-middle"
      />
    </span>
  );
}
