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
            Hi, I'm Grayson Smith, a passionate Computer Engineering student at Anderson University with a love for embedded systems and product design.
            I enjoy solving complex problems, learning new skills, and building projects that make a difference in people's lives.
            <br /><br /></></p>
          <h2 className="text-4xl font-bold mb-4">My Journey</h2>
            <p className="text-lg max-w-2xl">
            I first fell in love with computers in high school and started teaching myself Python. After being inspired by YouTube
            creators like Mark Rober and JLaservideo, I bought an Arduino Kit and started attempting to make my own projects. I had many 
            failed attempts at first, but I learned something new each time. I got accepted into Anderson University as a Computer Engineering 
            student and immediately knew that this degree was what God had planned for me. Every class I take teaches me something new which then 
            gives me a new idea for a project. Since coming to Anderson, I have completed many projects and labs both for class and just for fun.
            <br /><br /></></p>
          <h2 className="text-4xl font-bold mb-4">My Projects</h2>
            <p className="text-lg max-w-2xl">
            Of the many projects I have completed my top 3 have been the <Link to="/projects/truth-tables" className="text-accent font-bold">Truth Table Generator</Link> project, 
            the <Link to="/projects/truth-tables" className="text-accent font-bold">Button Game</Link> project, and the
             <Link to="/projects/truth-tables" className="text-accent font-bold">Solidworks Display Stand</Link> project. These projects and many more can be found doccumented on 
            the Project page.</p>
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
