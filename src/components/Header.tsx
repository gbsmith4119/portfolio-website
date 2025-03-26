"use client";

import { Link } from "react-router-dom";
import ColorScrollBar from "./ColorScrollbar";

interface headerProps {
  scroller?: boolean;
}

export default function Header({ scroller = true }: headerProps) {
  return (
    <header className="bg-sand fixed top-0 left-0 z-49 flex h-15 w-full items-center justify-center md:justify-end md:px-10">
      {/* Navigation on the Right */}
      {scroller && <ColorScrollBar />}
      <nav className="text-md flex gap-4 justify-self-end">
        <Link
          to="/"
          className="border-x-1 border-gray-400 px-2 hover:underline"
        >
          home
        </Link>
        <Link
          to="/projects"
          className="border-x-1 border-gray-400 px-2 hover:underline"
        >
          projects
        </Link>
        <Link
          to="/contact"
          className="border-x-1 border-gray-400 px-2 hover:underline"
        >
          contact me
        </Link>
      </nav>
    </header>
  );
}
