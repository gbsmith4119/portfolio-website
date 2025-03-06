import Mountain from "@/assets/images/Mountain.jpg";

import MeetConnected from "@/components/MeetConnected";
import MeetTheCrew from "@/components/MeetTheCrew";
import JoinForm from "@/pages/Join";

export default function Home() {
  return (
    <>
      <section className="justify-left w-full flex-row items-center bg-gradient-to-b from-[#cbdefd] via-[#488bf6] via-70% to-[#a4c7ff]">
        <div className="align-center flex h-screen items-center">
          <h1 className="mx-auto px-10 font-[Pacifico] text-4xl">
            Building a Show Like No Other
          </h1>
        </div>
        <div className="flex w-full flex-col">
          <MeetConnected />
        </div>
      </section>
      <section className="flex w-full flex-col justify-center">
        <h2 className="my-30 px-5 text-center text-2xl">
          <span className="fancy-bright-grad">
            Man <span className="text-near-black">vs</span> Fae
          </span>
          : The War That Shouldn't Have Started
        </h2>
        <div className="mx-atuo max-w-5xl self-center px-10 md:px-20">
          <h2>Synopsis</h2>
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
            <p className="md:mr-5">
              Fairies had occupied the continent for generations, unbothered by
              the growth of society. When a civil war suddenly rages across the
              land, The Crew thrives in their small town of{" "}
              <span className="underline">Greenbrook</span>. The teenagers grow
              curious when they uncover secrets about the war, but not everyone
              is on the same page. As the bigger picture comes into view,
              friends must band together and support each other while sorrow,
              grief, and mystery shroud the truth.
            </p>
            <img className="w-full object-cover" src={Mountain} />
          </div>
        </div>
        <h2 className="mt-30 px-5 text-center">
          Who is <span className="fancy-bright-grad">The Crew</span>?
        </h2>
        <MeetTheCrew />
      </section>

      <h2 className="mt-30 px-5 text-center text-2xl">
        How Can You <span className="fancy-bright-grad">Join</span>?
      </h2>
      <JoinForm />
    </>
  );
}
