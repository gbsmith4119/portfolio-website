import Mountain2 from "../assets/mountain2.jpg";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

// Paralax introduction to connected
export default function MeetConnected() {
  const imageRef = useRef(null);
  const headingRef = useRef(null);

  // Paralax effect with background heading
  useEffect(() => {
    const image = imageRef.current;
    const heading = headingRef.current;

    gsap.to(image, {
      scrollTrigger: {
        trigger: image,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      y: 200,
    });

    gsap.to(heading, {
      scrollTrigger: {
        trigger: heading,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
      y: 200,
    });
  }, []);

  return (
    <section className="min-h-screen mt-60 w-full flex flex-col">
      <img
        ref={imageRef}
        src={Mountain2}
        alt="Mountain"
        className="w-full h-96 object-cover absolute z-[-1]"
      />
      <h1
        ref={headingRef}
        className="justify-center text-white text-6xl mx-auto mt-10 santelia-script "
      >
        Connected
      </h1>
    </section>
  );
}
