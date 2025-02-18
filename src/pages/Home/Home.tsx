import Mountain2 from "@/assets/mountain2.jpg";
import MeetTheCrew from "@/sections/MeetTheCrew";

import AnimatedText from "@/components/AnimatedText";

export default function Home() {
  return (
    <>
      {/* Hero: CTA */}
      <section className="bg-light-purple h-screen w-full flex items-center justify-left">
        <div className="flex-co pl-10 sm:pl-30 mr-10">
          <div>
            <h2>We Are</h2>
            <AnimatedText
              words={["Animators", "Creators", "Storytellers"]}
              className="text-purple-600 font-bold py-2"
            />
          </div>
          <div className="flex-wrap justify-center gap-4 pt-10 space-x-2 space-y-2"></div>
        </div>
      </section>

      {/* Show: Goals, story, team, */}

      <MeetTheCrew />

      {/* Studio: Goals, story, team, */}
      <section className="bg-light-purple h-screen w-full flex flex-col">
        <h1 className="justify-center mx-auto mt-10">Our Studio, Connected</h1>
        <div className="flex flex-wrap justify-left gap-4 ml-10 mt-10">
          <h2>Goals</h2>
        </div>
      </section>
      {/* You: */}
    </>
  );
}
