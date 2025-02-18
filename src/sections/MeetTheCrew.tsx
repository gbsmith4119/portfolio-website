import EzraImage from "@/assets/crew/EzraImage.png";
import CindyIntro from "@/assets/audio/CindyIntro.mp3";
import AudioIcon from "@/assets/icons/AudioIcon.png";
import NoAudioIcon from "@/assets/icons/NoAudioIcon.png";

import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    <div className="flex flex-col items-center" onClick={playSound}>
      <h2 className="text-5xl text-purple hover:text-amber-300 pacifico-regular translate-y-4 drop-shadow-md z-1">
        {name}
      </h2>
      <div className="h-full bg-light-purple rounded-lg rounded-t-full overflow-clip">
        <img
          ref={charRef}
          className="object-fit justify-center"
          src={img}
          alt={`${name} from Connected`}
        />
      </div>
      {/* Audio Button (Only if the character has an audio) */}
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
  return (
    <div className="w-full text-center">
      <h2 className="mx-auto text-4xl font-bold">Meet "The Crew"</h2>
      <p className="text-lg">Ragtag teenagers who face an existential threat</p>

      <div
        className="flex flex-row overflow-x-auto 
                        sm:grid sm:grid-cols-3 sm:overflow-x-hidden sm:mx-auto
                        gap-6 max-w-3xl mt-10 px-4"
      >
        <CrewMember name="West" img={EzraImage} />
        <CrewMember name="Summer" img={EzraImage} />
        <CrewMember name="Cindy" img={EzraImage} audio={CindyIntro} />
        <CrewMember name="Ezra" img={EzraImage} />
        <CrewMember name="Winter" img={EzraImage} />
        <CrewMember name="Costel" img={EzraImage} />
      </div>
    </div>
  );
}
