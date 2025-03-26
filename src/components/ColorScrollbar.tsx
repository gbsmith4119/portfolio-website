"use client";

import { useEffect, useState } from "react";

export default function ColorScrollBar() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setScrollPercent((scrollTop / docHeight) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className="bg-sand absolute top-0 left-0 z-100 h-3"
        style={{ width: `${scrollPercent}%` }}
      >
        <div className="bg-richblack mt-1 min-h-2 min-w-2 translate-x-1 translate-y-[-2px] justify-self-end rounded-full" />
      </div>
      <div className="absolute top-1 left-0 flex h-1 w-screen">
        <div className="bg-blush h-full w-1/5" />
        <div className="bg-sand h-full w-1/5" />
        <div className="bg-richblack h-full w-1/5" />
        <div className="bg-moonstone h-full w-1/5" />
        <div className="bg-chao h-full w-1/5" />
      </div>
    </>
  );
}
