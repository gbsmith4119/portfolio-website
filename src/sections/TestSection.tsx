import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TestSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const tween = gsap.to(containerRef.current, {
      x: -10,
      duration: 3,
    });

    ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: 1000,
      animation: tween,
      pin: true,
      scrub: true,
      markers: true,
    });
  });

  return (
    <section className="h-50 bg-green-200">
      <div ref={wrapperRef}>
        <div ref={containerRef} className="overflow-x-visible flex flex-row">
          <div className="text-9xl text-amber-600">HELLO</div>
        </div>
      </div>
    </section>
  );
}
