import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface TypedLineProps {
  text: string;
  /** milliseconds to wait before typing starts */
  delay?: number;
  /** milliseconds per letter */
  speed?: number;
}

/** Types a line of text one letter at a time, with a blinking cursor. */
export default function TypedLine({ text, delay = 0, speed = 75 }: TypedLineProps) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    // People who prefer reduced motion see the full text straight away.
    if (reduce) {
      setCount(text.length);
      return;
    }

    setCount(0);
    let interval: number | undefined;

    const start = window.setTimeout(() => {
      let i = 0;
      interval = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) window.clearInterval(interval);
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [text, delay, speed, reduce]);

  const typing = count > 0 && count < text.length;

  return (
    <span aria-hidden="true" className="relative inline-block">
      {/* invisible full text keeps the space reserved, so nothing jumps while typing */}
      <span className="invisible">{text}</span>
      <span className="absolute left-0 top-0 whitespace-nowrap">
        {text.slice(0, count)}
        {typing && (
          <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-pulse bg-brand align-baseline" />
        )}
      </span>
    </span>
  );
}