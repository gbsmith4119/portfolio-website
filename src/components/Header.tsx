"use client";

import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";

interface HeaderProps {
  slideIn?: boolean;
}

export default function Header({ slideIn = false }: HeaderProps) {
  // Get scroll progress
  const { scrollY } = useScroll();

  // Define animation start and stop positions (pixels)
  const startPosition = 0;
  const endPosition = 300;

  // Define initial and final positions based on `slideIn`
  const initialTitleY = slideIn ? "30vh" : "0vh";
  const initialNavY = slideIn ? "-20vh" : "0vh";

  // Apply transforms dynamically
  const titleY = useTransform(
    scrollY,
    [startPosition, endPosition],
    [initialTitleY, "0vh"],
  );
  const navY = useTransform(
    scrollY,
    [startPosition, endPosition],
    [initialNavY, "0vh"],
  );

  return (
    <header className="fixed top-0 left-0 z-49 flex h-25 w-full justify-between px-5 backdrop-blur-xl sm:h-15 md:px-10">
      {/* Join Button on the Left */}
      <motion.div
        style={{ y: navY }}
        className="translate-y-15 sm:translate-y-5"
      >
        <Link
          to="/join"
          className="rect-button px-3 py-0 text-xl hover:underline"
        >
          Join
        </Link>
      </motion.div>

      {/* Animated Title - Centered Absolutely */}
      <motion.div
        style={{ y: titleY }}
        className="absolute left-1/2 -translate-x-1/2 translate-y-3"
      >
        <Link to="/">
          <span className="fancy-bright-grad font-[Pacifico] text-3xl tracking-wider whitespace-nowrap drop-shadow-md">
            Connection Studios
          </span>
        </Link>
      </motion.div>

      {/* Navigation on the Right */}
      <motion.nav
        style={{ y: navY }}
        className="flex translate-y-15 gap-4 justify-self-end text-xl sm:translate-y-5"
      >
        <Link to="/show" className="hover:underline">
          Show
        </Link>
        <Link to="/studio" className="hover:underline">
          Studio
        </Link>
        <Link to="/art" className="hover:underline">
          Art
        </Link>
      </motion.nav>
    </header>
  );
}
