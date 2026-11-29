import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import "./Headroom.css";

type State = "unfixed" | "pinned" | "unpinned";

/** Hides its content while scrolling down and brings it back on scroll up. */
export default function Headroom({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("unfixed");
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const own = ref.current?.offsetHeight ?? 0;
      setHeight(own || undefined);
      const goingDown = y > lastY;
      lastY = y;
      setState((current) => {
        if (y <= 0) return "unfixed";
        if (goingDown) return y > own ? "unpinned" : current;
        // Scrolling up: stay in the page flow while the header is still on screen.
        return current === "unfixed" ? "unfixed" : "pinned";
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ height }}>
      <div ref={ref} className={`headroom headroom-${state}`} data-state={state}>
        {children}
      </div>
    </div>
  );
}
