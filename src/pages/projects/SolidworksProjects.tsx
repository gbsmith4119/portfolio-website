import CupAnimation from "@/assets/images/solidworks/gsmith_P3_Animation.mp4";
import P1Img from "@/assets/images/solidworks/gsmith_P1_SV.png";
import FEA_Img from "@/assets/images/solidworks/gsmith_P3_FEA_Analysis.png";


export default function SolidworksProjects() {
  return (
    <>
      <h3 >Solidworks Projects</h3>
      <MediaList mediaFiles={[
        CupAnimation,
        FEA_Img,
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
