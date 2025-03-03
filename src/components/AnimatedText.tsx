import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface AnimatedTextProps {
  words: string[];
  interval?: number; // Time between transitions
  className?: string;
}

export default function AnimatedText({
  words,
  interval = 3000,
  className,
}: AnimatedTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={words[index]}
        className={className}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
      >
        {words[index]}
      </motion.span>
    </AnimatePresence>
  );
}

/* import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";

import gsap from "gsap";

interface AnimatedTextProps {
  words: string[];
  interval?: number; // Time between transitions
  className?: string;
}

export default function AnimatedText({
  words,
  interval = 3000,
  className,
}: AnimatedTextProps) {
  const [index, setIndex] = useState(0);
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <span ref={textRef} className={className}>
      {words[index]}
    </span>
  );
}
 */
