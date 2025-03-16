import darbieImg from "@/assets/images/MeetTheTeam/Team_Member_Darbie.png"; // Import images properly

export interface Artist {
  name: string;
  avatar: string;
  primaryURL: string;
  color: string;
}

export const studioArtists: Record<string, Artist> = {
  Absoladi: {
    name: "Absoladi",
    avatar: "https://randomuser.me/api/portraits/thumb/men/2.jpg",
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
