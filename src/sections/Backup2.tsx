import EzraImage from "@/assets/crew/EzraImage.png";
import CindyIntro from "@/assets/audio/CindyIntro.mp3";
import AudioIcon from "@/assets/icons/AudioIcon.png";
import NoAudioIcon from "@/assets/icons/NoAudioIcon.png";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scroll } from "react-locomotive-scroll";

gsap.registerPlugin(ScrollTrigger);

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
      className="crew-member min-w-[100vw] flex flex-col items-center"
      onClick={playSound}
    >
      <h2 className="text-5xl text-purple hover:text-amber-300 pacifico-regular translate-y-4 drop-shadow-md z-1">
        {name}
      </h2>
      <img
        ref={charRef}
        className="w-full max-w-xs"
        src={img}
        alt={`${name} from Connected`}
      />
      {audio ? (
        <>
          <img src={AudioIcon} alt="Play Audio" className="w-10 h-10" />
          <audio ref={audioRef} src={audio} preload="auto"></audio>
        </>
      ) : (
        <img src={NoAudioIcon} alt="No Audio" className="w-10 h-10" />
      )}
    </div>
  );
}

export default function MeetTheCrew() {
  const crewContainerRef = useRef<HTMLDivElement | null>(null);

  let tl = gsap.timeline();
  useEffect(() => {
    if (!crewContainerRef.current) return;
    const crewMembers = gsap.utils.toArray(".crew-member") as HTMLElement[];
    crewMembers.forEach((member, index) => {
      tl.to(member, {
        xPercent: -10,
      });
    });

    ScrollTrigger.create({
      animation: tl,
      trigger: crewContainerRef.current,
      start: "top top",
      end: () => "1000",
      markers: true,
      scrub: true,
    });
  }, []);

  return (
    <div className="w-full text-center">
      <div ref={crewContainerRef} className="">
        <CrewMember name="West" img={EzraImage} />
        <CrewMember name="Summer" img={EzraImage} />
        <CrewMember name="Cindy" img={EzraImage} audio={CindyIntro} />
      </div>
    </div>
  );
}
