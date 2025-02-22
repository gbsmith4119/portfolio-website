import EzraImage from "@/assets/crew/EzraImage.png";
import CindyIntro from "@/assets/audio/CindyIntro.mp3";

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { easeIn } from "framer-motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CrewMemberProps {
  name: string;
  img: string;
  audio?: string;
}

function CrewMember({ name, img, audio }: CrewMemberProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const charRef = useRef<HTMLImageElement | null>(null);

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Reset audio to start
      audioRef.current.play();
    }
  };

  return (
    <div
      id={name}
      className="min-w-screen border-2 flex flex-col items-center"
      onClick={playSound}
    >
      <h2 className="text-5xl text-purple hover:text-amber-300 pacifico-regular translate-y-10 drop-shadow-md z-1">
        {name}
      </h2>
      <img
        ref={charRef}
        className="h-[80vh] object-cover aspect-2/3 justify-center"
        src={img}
        alt={`${name} from Connected`}
      />
    </div>
  );
}

export default function MeetTheCrew() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const crewMembers = [
    "#West",
    "#Summer",
    "#Cindy",
    "#Ezra",
    "#Winter",
    "#Costel",
  ];

  useGSAP(() => {
    const tl = gsap.timeline();

    const holdSpace = 15;
    const easing = "power1.inOut";

    crewMembers.forEach((member, i) => {
      gsap.set(member, { xPercent: 100, yPercent: -100 * i });

      tl.startTime(0.5);

      tl.to(
        member,
        {
          keyframes: [
            { xPercent: holdSpace, duration: 1, ease: easing }, // ✅ Ease In
            { xPercent: -holdSpace, duration: 2, ease: easing }, // 🚀 Linear motion
            { xPercent: -100, duration: 1, ease: easing }, // 🎯 Ease Out
          ],
        },
        "-=0.5"
      );
    });
    ScrollTrigger.create({
      animation: tl,
      trigger: containerRef.current,
      start: "top top",
      end: () => `+=${3 * window.innerWidth}`,
      pin: true,
      scrub: 1,
      markers: true,
    });
  });

  return (
    <>
      <h2 className="text-4xl font-bold text-center">Meet "The Crew"</h2>
      <p className="text-lg text-center">
        Ragtag teenagers who face an existential threat
      </p>
      <div ref={wrapperRef} className="overflow-x-clip">
        <div ref={containerRef} className="flex flex-col p-0 m-0">
          <CrewMember name="West" img={EzraImage} />
          <CrewMember name="Summer" img={EzraImage} />
          <CrewMember name="Cindy" img={EzraImage} audio={CindyIntro} />
          <CrewMember name="Ezra" img={EzraImage} />
          <CrewMember name="Winter" img={EzraImage} />
          <CrewMember name="Costel" img={EzraImage} />
        </div>
      </div>
    </>
  );
}
// Compare this snippet from src/sections/MeetConnected.tsx:
