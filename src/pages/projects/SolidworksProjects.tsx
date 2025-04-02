import CupAnimation from "@/assets/images/solidworks/gsmith_P3_Animation.mp4";
import P1Img from "@/assets/images/solidworks/gsmith_P1_SV.png";
import FEA_Img from "@/assets/images/solidworks/gsmith_P3_FEA_Analysis.png";
import Bottle from "src/assets/images/solidworks/BottleProject.png";
import Jack from "src/assets/images/solidworks/CarJack.png";
import Jack_Exp from "src/assets/images/solidworks/CarJackExploded.png";
import Stand from "src/assets/images/solidworks/DisplayStand.png";
import StandCup from "src/assets/images/solidworks/DisplayStand+Cup.png";


export default function SolidworksProjects() {
  return (
    <>
      <h3 >Solidworks Projects</h3>
      <h4 className="mb-1 text-lg font-semibold">Display Stand</h4>
      <MediaList mediaFiles={[
        Stand,
        StandCup,
        CupAnimation,
        FEA_Img,
      ]} />
      
      <h4 className="mb-1 text-lg font-semibold">Car Jack</h4>
      <MediaList mediaFiles={[
        Jack,
        Jack_Exp,
      ]} />
      
      <h4 className="mb-1 text-lg font-semibold">Pumpkin Water Bottle</h4>
      <MediaList mediaFiles={[
        Bottle,
        P1Img,
      ]} />
    </>
  );
}


function isVideo(file: string): boolean {
  return file.endsWith(".mp4") || file.endsWith(".webm") || file.endsWith(".ogg");
}


interface MediaListProps {
  mediaFiles: string[];
}

export const MediaList = ({ mediaFiles }: MediaListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 justify-center">
      {mediaFiles.map((src, index) => (
        <div
          key={index}
          className="overflow-hidden rounded shadow-md transition-transform duration-300 hover:scale-105 border-2 border-gray-300 items-center max-w-3xl mx-auto "
        >
          {isVideo(src) ? (
            <video
              src={src}
              controls
              preload="canplay"
              className="object-fit aspect-video"
            />
          ) : (
            <img
              src={src}
              alt={`Media ${index + 1}`}
              className="object-fit aspect-auto h-full"
            />
          )}
        </div>
      ))}
    </div>
  );
};
