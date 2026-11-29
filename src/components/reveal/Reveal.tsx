import { cloneElement, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactElement, Ref } from "react";
import "./Reveal.css";

type Revealable = { className?: string; style?: CSSProperties; ref?: Ref<HTMLElement> };

type Props = {
  children: ReactElement<Revealable>;
  from?: "bottom" | "left" | "right";
  distance?: string;
  duration?: number;
  /** false slides the element in without fading it. */
  fade?: boolean;
};

const offsets = {
  bottom: (d: string) => ["0px", d],
  left: (d: string) => [`calc(-1 * ${d})`, "0px"],
  right: (d: string) => [d, "0px"],
};

/** Animates its child in the first time it scrolls into view. */
export default function Reveal({ children, from = "bottom", distance = "100%", duration = 1000, fade = true }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setShown(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const [x, y] = offsets[from](distance);
  return cloneElement(children, {
    ref,
    className: [children.props.className, "reveal", shown ? "reveal-shown" : "reveal-hidden"]
      .filter(Boolean)
      .join(" "),
    style: {
      ...children.props.style,
      "--reveal-x": x,
      "--reveal-y": y,
      "--reveal-opacity": fade ? 0 : 1,
      animationDuration: `${duration}ms`,
    } as CSSProperties,
  });
}
