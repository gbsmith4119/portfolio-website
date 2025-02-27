import MeetTheCrew from "@/sections/MeetTheCrew";

import AnimatedText from "@/components/AnimatedText";
import MeetConnected from "@/sections/MeetConnected/MeetConnected";

export default function Home() {
  return (
    <>
      {/* Hero: CTA  */}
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
      <MeetConnected />

      <br />
      <br />
      <br />
      {/* Studio: Goals, story, team, */}
      <MeetTheCrew />

      {/* You: */}
    </>
  );
}
