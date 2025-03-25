import darbieImg from "@/assets/images/MeetTheTeam/Darbie.jpg"; // Import images properly
import AbsoladiImg from "@/assets/images/MeetTheTeam/Absoladi.jpg";

export interface Artist {
  name: string;
  avatar: string;
  primaryURL: string;
  color: string;
}

export const studioArtists: Record<string, Artist> = {
  Absoladi: {
    name: "Absoladi",
    avatar: AbsoladiImg,
    primaryURL: "https://www.instagram.com/absoladi_art/",
    color: "#bc6d60",
  },
  Darbie: {
    name: "Darbie Doodles",
    avatar: darbieImg,
    primaryURL: "https://www.instagram.com/darbie_doodles_/",
    color: "#f8ba17",
  },
};


