import Birds from "./assets/background/Layer0.png";
import Ground from "./assets/background/Layer1.png";
import TownMountains from "./assets/background/Layer2.png";
import Forest from "./assets/background/Layer3.png";
import DistantMountinas from "./assets/background/Layer4.png";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";


import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";


gsap.registerPlugin(ScrollTrigger);

interface ParalaxImageProps {
  imgs: {
    name: string;
    distance: number;
    offset?: number;
  }[];
  scale: number;
  aspect?: number;
  offsetLayers?: number;
}

function ParalaxImage({
  imgs,
  scale,
  aspect = 16 / 9,
  offsetLayers = 0,
}: ParalaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    imgs.forEach((img, index) => {
      const offset =
        (((img.offset || 0) - offsetLayers) / 100) * -window.innerHeight;
      gsap.set(`.parallax-img-${index}`, {
        y: offset,
      });
      gsap.from(`.parallax-img-${index}`, {
        y: () => `${(1 / img.distance) * scale - offset}%`,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom top",
          scrub: 2,
        },
      });
    });
  }, [imgs, scale]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-clip"
      style={{
        aspectRatio: `${aspect}`,
      }}
    >
      {imgs.map((img, index) => (
        <img
          src={img.name}
          key={index}
          className={`parallax-img-${index} top-0 left-0 w-full h-full object-cover absolute`}
        />
      ))}
    </div>
  );
}

export default function MeetConnected() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: 2,
        },
      }
    );
  }, []);

  return (
    <div className="w-full flex flex-col bg-gradient-to-b from-light-purple to-[#488BF6]">

      <h1
        ref={headingRef}
        className="justify-center text-6xl mt-10 mx-auto pacifico-regular text-white text-outline tracking-widest drop-shadow-[4px_4px_0_var(--color-purple)]"
      >
        Connected
      </h1>

      <ParalaxImage
        imgs={[
          { name: DistantMountinas, distance: 100, offset: 0 },
          { name: Forest, distance: 40, offset: 0 },
          { name: TownMountains, distance: 30, offset: 0 },
          { name: Ground, distance: 100, offset: 0 },
          { name: Birds, distance: 10, offset: -5 },
        ]}
        scale={1000}
        aspect={16 / 9}
        offsetLayers={0}
      />
    </div>
  );
}
