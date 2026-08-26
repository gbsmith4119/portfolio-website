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
            Electrical Engineering Student & Maker
          </p>
        </div>
        <p className="absolute bottom-10 left-1/2 -translate-x-1/2 transform text-xl">
          ↓ read more
        </p>
      </section>
      <section className="flex flex-col items-center w-full bg-gray-100 justify-center px-5 py-10">
        <div className="w-full max-w-7xl flex flex-col md:flex-row items-center">
        {/* About me */}
        <div className="flex flex-col">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg max-w-2xl">
            Hi, my name is Grayson Smith. I'm an Electrical Engineering student at Anderson University with a passion for embedded systems and product design.
            My life goal is to use my skills in engineering to solve complex problems with elegant and efficent solutions. 
            <br /><br /></p>
          <h2 className="text-4xl font-bold mb-4">My Journey</h2>
          <p className="text-lg max-w-2xl">
            I first fell in love with computers in high school and started teaching myself Python. After being inspired by YouTube
            creators like Mark Rober and JLaservideo, I bought an Arduino Kit and started attempting to make my own projects. It was a struggle
            to get a simple motion sensor program working but every roadblock taught me something new each time. I got accepted into Anderson 
            University as an Electrical Engineering student and immediately knew that this degree was what God planned for me. Every class teaches 
            me something new, which gives me another project idea. My courses in embedded systems, microcontroller interfacing, data structures, 
            and control systems have inspired many ideas and gave me the foundational knowledge I apply on my projects. For example, my
            <Link to="/projects/music-box" className="text-accent font-bold"> Arduino Music Box</Link> project was inspired by a lab in embedded systems
            where we generated sound tones on a PIC32 microcontroller.
            <br /><br /></p>
          <h2 className="text-4xl font-bold mb-4">My Projects</h2>
          <p className="text-lg max-w-2xl">
            Out of all my projects, my 3 favorite are the <Link to="/projects/neural-network" className="text-accent font-bold">Neural Network</Link> project, 
            the <Link to="/projects/web-led" className="text-accent font-bold">Web Server Controlled LED</Link> project, and the
             <Link to="/projects/solidworks" className="text-accent font-bold"> Solidworks Display Stand</Link> project. These projects and many more can be found doccumented on 
            the <Link to="/projects" className="text-accent font-bold"> projects</Link> page.</p>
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
        </div>
      </section>
    </>
  );
}
