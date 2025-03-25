import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Artist } from "@/constants/studioArtists";
import { IconBrandInstagram } from "@tabler/icons-react";



export interface ArtCreditProps {
  artist: Artist;
}

export function ArtCreditCoin({ artist }: ArtCreditProps) {
  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={{
        hover: { width: "auto", size: 1.1 },
        initial: { width: 0, size: 1 },
      }}
      className="max-w-fit min-w-14 cursor-pointer overflow-clip rounded-full bg-white p-2 text-black"
    >
      {/* Clickable Wrapper */}
      <Link
        to={artist.primaryURL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2"
      >
        {/* Artist Image */}
        <img
          className="z-10 h-10 w-10 rounded-full object-cover outline-4"
          style={{ outlineColor: artist.color }}
          src={artist.avatar}
          alt={artist.name}
        />
        {/* Artist Name (Appears on Hover) */}
        <span className="relative text-nowrap">{artist.name}</span>
        <IconBrandInstagram size={32} />
        <span />
      </Link>
    </motion.div>
  );
}
