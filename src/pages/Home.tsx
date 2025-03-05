import { useRef } from "react";
import { Link } from "react-router-dom";

import Mountain from "@/assets/images/Mountain.jpg";

import MeetConnected from "@/components/MeetConnected";
import MeetTheCrew from "@/components/MeetTheCrew";

export default function Home() {
  const headerRef = useRef<HTMLHeadElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* Header */}
      <header
        ref={headerRef}
        className="absolute flex h-20 w-full flex-row items-center justify-between px-20"
      >
        <Link
          to="/join"
          className="rect-button px-3 py-0 text-xl hover:underline"
        >
          Join
        </Link>
        {/* Logo & Title (Centered) */}
        <div ref={titleRef} className="absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="flex pb-2 sm:pb-0 sm:pl-5">
            <span className="font-[Pacifico] text-3xl tracking-wider">
              Connection Studios
            </span>
          </Link>
        </div>

        {/* Navigation (Right) */}
        <nav className="flex gap-4 justify-self-end pr-0 text-xl">
          <Link to="/show" className="hover:underline">
            Show
          </Link>
          <Link to="/studio" className="hover:underline">
            Studio
          </Link>
          <Link to="/art" className="hover:underline">
            Art
          </Link>
        </nav>
      </header>
      {/* Transition to Meet Connected  */}
      <section className="justify-left w-full flex-row items-center bg-gradient-to-b from-[#cbdefd] via-[#488bf6] via-70% to-[#a4c7ff]">
        <div className="flex items-center">
          <h1 className="mx-auto pt-40 font-[Pacifico] text-4xl">
            Building a Show Like No Other
          </h1>
        </div>
        <div className="flex w-full flex-col">
          <MeetConnected />
        </div>
      </section>
      <section className="flex w-full flex-col justify-center">
        <h2 className="my-30 px-5 text-center text-2xl">
          Man vs Fae: The War That Shouldn't Have Started
        </h2>
        <div className="mx-atuo max-w-5xl self-center px-10 md:px-20">
          <h2>Synopsis</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
    </>
  );
}
