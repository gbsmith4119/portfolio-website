"use client";

import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-dark text-light  top-0 left-0 z-49 flex h-15 w-full items-center  justify-center md:justify-end md:px-10">
      <nav className="text-lg flex gap-4 justify-self-end">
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

interface SubheaderProps {
  text: string;
}
export function Subheader({ text }: SubheaderProps) {
  return (
    <>
      {/* Fixed Subheader */}
      < div className="pt-10 bg-dark pl-20" >
        <h1 className="text-2xl font-bold italic text-light">
          {text}
        </h1>
      </div >
    </>
  )
}