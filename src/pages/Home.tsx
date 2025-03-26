import ContactForm from "@/pages/Contact";
import HeroImage from "@/assets/images/HeroImage.jpg";
import Typewriter from "typewriter-effect";

export default function Home() {
  return (
    <>
      <section className="text-sand relative flex h-screen flex-col justify-center pt-20">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HeroImage})` }}
        />
        {/* Gray Overlay */}
        <div className="absolute inset-0 bg-gray-900 opacity-50" />
        {/* Content */}
        <div className="relative mx-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <h1 className="text-6xl font-normal whitespace-pre-line md:text-center md:text-8xl">
            <Typewriter
              onInit={(typewriter) => {
                typewriter.typeString("Grayson\nSmith").pauseFor(1000).start();
              }}
              options={{ autoStart: true, loop: false, delay: 100 }}
            />
          </h1>
          <div className="flex items-center md:pl-10">
            Code • Logic • Impact
            <br />
            Computer Engineering Student & Builder
          </div>
        </div>
        <p className="absolute bottom-10 left-1/2 -translate-x-1/2 transform text-xl">
          ↓ read more
        </p>
      </section>
      <ContactForm />
    </>
  );
}
