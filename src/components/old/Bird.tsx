import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Bird() {
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);
  const [wingOffset, setWingOffset] = useState(0); // Initial Y value for middle point

  useEffect(() => {
    const handleScroll = (event: WheelEvent) => {
      setWingOffset((prev) => prev + event.deltaY / 50);
    };

    window.addEventListener("wheel", handleScroll);
    return () => window.removeEventListener("wheel", handleScroll);
  }, []);

  useEffect(() => {
    gsap.to(leftWingRef.current, {
      attr: { points: `4 3 0 ${3 - 3 * Math.cos(wingOffset)} 2 3Z` },
      duration: 0.5,
      ease: "power2.out",
    });
    gsap.to(rightWingRef.current, {
      attr: { points: `4 3 6 ${3 - 3 * Math.cos(wingOffset)} 2 3Z` },
      duration: 0.5,
      ease: "power2.out",
    });
  }, [wingOffset]); // Runs when wingOffset updates

  return (
    <>
      <svg className="w-50 h-50 fixed z-0" viewBox="0 0 6 6">
        {/* Right Wing */}
        <polygon ref={rightWingRef} points={`4 3 6 0 2 3Z`} fill="lightblue" />
        {/* Left Wing */}
        <polygon ref={leftWingRef} points={`4 3 0 0 2 3Z`} fill="blue" />
      </svg>
      {/* Display deltaY */}
      <div className="fixed top-10 left-10 text-white bg-black p-2">
        Scroll deltaY: {wingOffset}
      </div>
    </>
  );
}
