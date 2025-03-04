import MeetTheCrew from "@/sections/MeetTheCrew";

import Mountain from "@/assets/Mountain.jpg";


import AnimatedText from "@/components/AnimatedText";
import MeetConnected from "@/sections/MeetConnected/MeetConnected";

// Fancy UI Testing
import { RainSection } from "./RainSection";
import { Cards } from "./Cards";

export default function Home() {
  return (
    <>
      {/* Hero: CTA  */}
      <section className="bg-light-purple justify-left flex h-[70vh] w-full items-center">
        <div className="flex-co mr-10 pl-10 sm:pl-30">
          <div>
            <h2>We Are</h2>
            <h1 className="py-2 font-bold text-purple-600">
              <AnimatedText words={["Animators", "Creators", "Storytellers"]} />
            </h1>
            <button className="text-purple-700">Get Started</button>
          </div>
          <div className="flex-wrap justify-center gap-4 space-y-2 space-x-2 pt-10"></div>
        </div>
      </section>

      <MeetConnected />
      {/*  Intro Section */}
      <div className="inset-shadow-sm border-2 border-near-black bg-purple/80 max-w-2xl mx-auto my-10 rounded-[1rem]" >
        <h2 className="italic text-center p-5">
          "A show about{" "}
          <AnimatedText
            className="text-white "
            words={["family", "loss", "mystery", "connection"]}
            interval={2000}
          />
          "
        </h2 ></div >
      <section className="p-10">

        <div className="mt-10 max-w-2xl mx-auto">
          <h2 className="mb-2">Story</h2>
          <p className="border-purple border-l-2 pl-2">
            {/*TODO: fix text */}
            Fairies had occupied the continent for generations, unbothered by
            the growth of society. When a civil war suddenly rages across the
            land, <span className="font-bold italic">The Crew</span> hunkers
            down in their small town of Apple Valley. The teenagers grow curious
            when they uncover secrets about the war, but not everyone is on the
            same page. As the bigger picture comes into view, friends must band
            together and support each other in these hard times.
          </p>
        </div>
      </section>
      <MeetTheCrew />

      {/* Goals */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <img src={Mountain} className="object-cover" />
        <div>
          <h2>Goals</h2>
          <ul className="list-image-[url('/src/assets/icons/plus.svg')] pt-2 pl-5 text-2xl italic">
            <li>Make an impact</li>
            <li>Tell a story</li>
            <li>Create a community</li>
          </ul>
        </div>
      </div>

      {/* Studio: Goals, story, team, */}
      {/* You: */}
    </>
  );
}
