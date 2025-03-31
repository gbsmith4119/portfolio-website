import HeroImage from "@/assets/images/HeroImage.jpg";
import Typewriter from "typewriter-effect";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

export default function Home() {
  return (
    <>

      <section className="text-sand relative flex h-screen flex-col ">

        <Header />
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat "
          style={{ backgroundImage: `url(${HeroImage})` }}
        />
        {/* Gray Overlay */}
        <div className="absolute inset-0 bg-gray-900 opacity-85 " />
        {/* Content */}
        <div className="relative mx-10 grid grid-cols-1 gap-5 md:grid-cols-2 items-center my-auto">
          <h1 className="text-6xl font-normal whitespace-pre-line md:text-center md:text-8xl items-center mx-auto ">
            <Typewriter
              onInit={(typewriter) => {
                typewriter.typeString("Grayson\nSmith").pauseFor(1000).start();
              }}
              options={{ autoStart: true, loop: false, delay: 100 }}
            />
          </h1>
          <p className="flex items-center text-2xl md:pl-10 text-center">
            Design • Code • Impact
            <br />
            Computer Engineering Student & Maker
          </p>
        </div>
        <p className="absolute bottom-10 left-1/2 -translate-x-1/2 transform text-xl">
          ↓ read more
        </p>
      </section>
      <section className="flex flex-col md:flex-row items-center max-w-7xl bg-gray-100 justify-center px-5  py-10">
        {/* About me */}
        <div className="flex flex-col">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg max-w-2xl">
            Hi, I'm Grayson Smith, a passionate Computer Engineering student with a love for technology and innovation.
            I enjoy solving complex problems, learning new skills, and building projects that make a difference.
            <br />
            <br />
            One of my my favorite projects has been the <Link to="/projects/truth-tables" className="text-accent font-bold">Truth Table</Link> project. Go check it out!</p>
        </div>
        <div className=" flex flex-row">

          <div className="flex flex-row md:flex-col ml-10 gap-10">
            <button>
              <Link to="/projects">See my Projects</Link>
            </button>
            <button>
              <Link to="/contact">Connect with Me</Link>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
