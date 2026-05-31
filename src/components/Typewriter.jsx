import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Typewriter({ text = "", speed = 80 }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="tracking-wide">
      {display}
      <span className="animate-pulse">|</span>
    </span>
  );
}