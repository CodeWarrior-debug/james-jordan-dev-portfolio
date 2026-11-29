import { useEffect, useRef } from "react";
import "./Top.css";

export default function Top() {
  const ref = useRef<HTMLButtonElement>(null);

  function TopEvent() {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
  }

  useEffect(() => {
    const onScroll = () => {
      const scrolled = document.body.scrollTop > 20 || document.documentElement.scrollTop > 20;
      if (ref.current) ref.current.style.visibility = scrolled ? "visible" : "hidden";
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button ref={ref} onClick={TopEvent} id="topButton" title="Go to top" style={{ visibility: "hidden" }}>
      <i className="fas fa-hand-point-up" aria-hidden="true"></i>
    </button>
  );
}
