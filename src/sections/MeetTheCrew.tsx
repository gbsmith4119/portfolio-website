import EzraImage from "@/assets/crew/EzraImage.png";
import CindyIntro from "@/assets/audio/CindyIntro.mp3";

import { useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function MeetTheCrew() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const crewTlRef = useRef<gsap.core.Timeline | null>(null);
  const [currentMember, setCurrentMember] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const charRef = useRef<HTMLImageElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);

  const crewMembers = [
    { name: "West", img: EzraImage, color: "#FFB6C1" },
    { name: "Summer", img: EzraImage, color: "#FFD700" },
    { name: "Cindy", img: EzraImage, audio: CindyIntro, color: "#87CEFA" },
    { name: "Ezra", img: EzraImage, color: "#98FB98" },
    { name: "Winter", img: EzraImage, color: "#B0C4DE" },
    { name: "Costel", img: EzraImage, color: "#D8BFD8" },
  ];

  const playSound = (audio?: string) => {
    if (audio) {
      if (audioRef.current) {
        gsap.to(audioRef.current, {
          volume: 0,
          duration: 0.5,
          onComplete: () => {
            audioRef.current?.pause();
            audioRef.current = null;
          },
        });
      }
      audioRef.current = new Audio(audio);
      audioRef.current.volume = 1;
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  const animateTransition = (index: number) => {
    const { color, audio } = crewMembers[index];
    if (crewTlRef.current) crewTlRef.current.kill();

    const tl = gsap.timeline();
    tl.to([charRef.current, nameRef.current], {
      opacity: 0,
      x: -100,
      duration: 0.6,
      ease: "power2.in",
    })
      .to(
        wrapperRef.current,
        {
          background: `radial-gradient(circle at bottom center, transparent 0%, transparent 70%)`,
          duration: 0.6,
          ease: "power2.in",
        },
        "<"
      )
      .add(() => {
        setCurrentMember(index);
        playSound(audio);
      })
      .to(wrapperRef.current, {
        background: `radial-gradient(circle at bottom center, ${color} 0%, transparent 70%)`,
        duration: 0.8,
        ease: "power2.out",
      })
      .fromTo(
        [charRef.current, nameRef.current],
        { opacity: 0, x: 100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
        }
      );

    crewTlRef.current = tl;
  };

  const handleNavigation = (direction: "next" | "prev") => {
    const newIndex =
      direction === "next"
        ? (currentMember + 1) % crewMembers.length
        : (currentMember - 1 + crewMembers.length) % crewMembers.length;
    animateTransition(newIndex);
  };

  useGSAP(() => {
    animateTransition(currentMember);
  }, []);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold text-center">Meet \"The Crew\"</h2>
      <p className="text-lg text-center mb-4">
        Ragtag teenagers who face an existential threat
      </p>
      <div
        ref={wrapperRef}
        className="relative w-full max-h-screen flex items-center justify-center overflow-hidden transition-colors duration-500"
      >
        <div
          onClick={() => handleNavigation("prev")}
          className="absolute left-0 w-[20%] h-full max-h-screen 
          text-purple hover:text-amber-300 pacifico-regular drop-shadow-md 
          flex justify-center items-center text-6xl cursor-pointer"
        >
          {"<"}
        </div>
        <>
          <h1
            id="crew-member-name"
            ref={nameRef}
            className="absolute top-[8%] text-7xl w-full text-center leading-tight
            text-purple hover:text-amber-300 pacifico-regular drop-shadow-md z-10"
          >
            {crewMembers[currentMember].name}
          </h1>
          <img
            onClick={() => playSound(crewMembers[currentMember].audio)}
            ref={charRef}
            className="max-h-screen max-w-full object-contain object-bottom cursor-pointer"
            src={crewMembers[currentMember].img}
            alt={`${crewMembers[currentMember].name} from Connected`}
          />
        </>
        <div
          onClick={() => handleNavigation("next")}
          className="absolute right-0 w-[20%] h-full max-h-screen 
          text-purple hover:text-amber-300 pacifico-regular drop-shadow-md 
          flex justify-center items-center text-6xl cursor-pointer"
        >
          {">"}
        </div>
      </div>
    </div>
  );
}
