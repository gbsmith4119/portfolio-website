import React, { JSX } from "react";


function isVideo(file: string): boolean {
  return file.endsWith(".mp4") || file.endsWith(".webm") || file.endsWith(".ogg");
}

export default function SolidworksProjects(): JSX.Element {
  return (
    <div className="min-h-screen bg-light px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold text-primary">SolidWorks Projects</h1>
      <MediaList mediaFiles={[
        "/src/assets/images/solidworks/gsmith_P3_Animation.mp4",
        "/src/assets/images/solidworks/gsmith_P1_SV.png",
        "/src/assets/images/solidworks/gsmith_P3_FEA_Analysis.png", // video file
        // add more media files as needed
      ]} />
    </div>
  );
}

interface MediaListProps {
  mediaFiles: string[];
}

export const MediaList: React.FC<MediaListProps> = ({ mediaFiles }) => {
  return (
    <div className="flex flex-wrap gap-4">
      {mediaFiles.map((src, index) => (
        <div
          key={index}
          className="overflow-hidden rounded shadow-md transition-transform duration-300 h-75 w-auto hover:scale-105"
        >
          {isVideo(src) ? (
            <video
              src={src}
              controls
              preload="canplay"
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={src}
              alt={`Media ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      ))}
    </div>
  );
};
