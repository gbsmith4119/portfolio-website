import EzraImage from "@/assets/images/MeetTheCrew/EzraImage.png";
import CostelImage from "@/assets/images/MeetTheCrew/CostelImage.png";
import CindyIntro from "@/assets/audio/CindyIntro.mp3";

import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const crewMembers = [
  { name: "West", img: EzraImage, color: "#FFB6C1" },
  { name: "Summer", img: EzraImage, color: "#FFD700" },
  { name: "Cindy", img: EzraImage, audio: CindyIntro, color: "#87CEFA" },
  { name: "Ezra", img: EzraImage, color: "#98FB98" },
  { name: "Winter", img: EzraImage, color: "#B0C4DE" },
  { name: "Costel", img: CostelImage, color: "#D8BFD8" },
];

export default function MeetTheCrew() {
  return (
    <>
      <div className="mx-0 grid grid-cols-3 gap-6 py-20 sm:mx-20">
        {crewMembers.map((member, index) => (
          <CrewMemeber
            key={index}
            name={member.name}
            img={member.img}
            color={member.color}
            audio={member.audio}
          />
        ))}
      </div>
    </>
  );
}

interface CrewMemberProps {
  name: string;
  img: string;
  color: string;
  audio?: string;
}

export function CrewMemeber({ name, img, color, audio }: CrewMemberProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playSound = (audioSrc?: string) => {
    if (!audioSrc) return;

    if (audioRef.current) {
      // Fade out current audio before playing a new one
      gsap.to(audioRef.current, {
        volume: 0,
        duration: 0.5,
        onComplete: () => {
          audioRef.current?.pause();
          audioRef.current = null;
          startNewAudio(audioSrc);
        },
      });
    } else {
      startNewAudio(audioSrc);
    }
  };

  const startNewAudio = (audioSrc: string) => {
    audioRef.current = new Audio(audioSrc);
    audioRef.current.volume = 0; // Start at 0 volume
    audioRef.current.currentTime = 0;
    audioRef.current.play();

    // Animate volume fade-in
    gsap.to(audioRef.current, {
      volume: 1,
      duration: 0.5,
    });

    // Cleanup when audio ends
    audioRef.current.addEventListener("ended", () => {
      audioRef.current = null;
    });
  };

  return (
    <CardContainer className="inter-var w-full">
      <CardBody
        style={{ backgroundColor: color }}
        className={`group/card relative h-auto w-auto rounded-xl border border-black/[0.1] p-6 sm:w-[30rem] dark:border-white/[0.2] dark:bg-black dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]`}
      >
        <CardItem
          translateZ="50"
          className="justify-self-center font-[Pacifico] text-xl"
        >
          {name}
        </CardItem>

        <CardItem translateZ="100" className="mt-4 w-full">
          <img
            src={img}
            height="1000"
            width="1000"
            className="border-near-black h-60 w-full border-b-0 object-cover group-hover/card:drop-shadow-xl"
            alt={`The character ${name} from Connected.`}
          />
        </CardItem>
        <div className="mt-6 flex items-center justify-between">
          <CardItem
            translateZ={20}
            as="p"
            href="https://twitter.com/mannupaaji"
            target="__blank"
            className="rounded-xl px-4 py-2 text-xs font-normal dark:text-white"
          >
            Voice Actor{" "}
            <span className="drop-shadow-md">{audio ? "✅" : "❌"}</span>
          </CardItem>
          {audio ? (
            <CardItem
              translateZ={20}
              as="div"
              onClick={() => audio && playSound(audio)}
              className="rounded-xl bg-black px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-black"
            >
              Listen
            </CardItem>
          ) : (
            <CardItem
              translateZ={20}
              as={Link}
              to="/join"
              className="rounded-xl bg-black px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-black"
            >
              Voice {name}
            </CardItem>
          )}
        </div>
      </CardBody>
    </CardContainer>
  );
}
