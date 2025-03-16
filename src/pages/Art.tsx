"use client";

import { LayoutGrid } from "@/components/ui/layout-grid";
import { ArtCreditCoin } from "@/components/ArtCredit";
import { studioArtists } from "@/constants/studioArtists";

export default function Art() {
  return (
    <>
      <div className="mx-5 mt-30 text-center sm:mx-20">
        <h1 className="mb-10">From Our Artists</h1>
        <h3>Click photos to see more of their awesome work.</h3>
      </div>
      <div className="mx-5 h-[130vh] self-center py-20 text-white sm:mx-20">
        <LayoutGrid cards={cards} />
      </div>
    </>
  );
}

import AbsValentine from "@/assets/images/art/Absolidi_Valentines_Day.png";
import CrewSelfie from "@/assets/images/art/Connected_Crew_Selfie.png";
import CrewNewYears from "@/assets/images/art/Crew_New_Years.png";
import EnochAndPetals from "@/assets/images/art/Enoch_And_Petals.png";

const cards = [
  {
    id: 1,
    content: (
      <>
        <ArtCreditCoin artist={studioArtists.Absoladi} />
        <p>Valentines Day!</p>
      </>
    ),
    className: "md:col-span-2",
    thumbnail: AbsValentine,
  },
  {
    id: 2,
    content: (
      <>
        <ArtCreditCoin artist={studioArtists.Darbie} />
        <p>Crew Selfie ✌️</p>
      </>
    ),
    className: "col-span-1",
    thumbnail: CrewSelfie,
  },
  {
    id: 3,
    content: (
      <>
        <ArtCreditCoin artist={studioArtists.Darbie} />
        <p>New Years @ Costel's</p>
      </>
    ),
    className: "col-span-1",
    thumbnail: CrewNewYears,
  },
  {
    id: 4,
    content: (
      <>
        <ArtCreditCoin artist={studioArtists.Darbie} />
        <p>Just Enoch and Petals</p>
      </>
    ),
    className: "md:col-span-2",
    thumbnail: EnochAndPetals,
  },
];
