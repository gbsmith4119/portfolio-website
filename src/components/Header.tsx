import ConnectedAnimation from "@/assets/logos/ConnectedAnimation.svg";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface HeaderProps {
  fixedHeader?: boolean;
}

export default function Header({ fixedHeader }: HeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;

    if (fixedHeader) {
      ScrollTrigger.create({
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (self.direction === 1) {
            // Scrolling down
            gsap.to(header, { y: -100, duration: 0.5, ease: "power1.out" });
          } else {
            // Scrolling up
            gsap.to(header, { y: 0, duration: 0.5, ease: "power1.out" });
          }
        },
      });
    } else {
      return;
      // Here if you want the other animation
      gsap.fromTo(
        header,
        { y: 0 },
        {
          y: -100, // Move the header up when scrolling down
          ease: "power2.out",
          scrollTrigger: {
            trigger: document.body,
            start: "top+=50", // When the user scrolls 50px down
            end: "bottom",
            scrub: true, // Smooth transition based on scroll direction
          },
        },
      );
    }
  }, []);

  return (
    <header
      ref={headerRef}
      className={`from-purple/90 to-yellow/80 z-10 flex w-full flex-col items-center justify-between bg-gradient-to-r p-3 backdrop-blur-sm sm:flex-row sm:p-4 ${
        fixedHeader ? "fixed" : ""
      }`}
    >
      {/* Logo & Title (Left) */}
      <Link to="/" className="flex items-center pb-2 sm:pb-0 sm:pl-5">
        <img
          src={ConnectedAnimation}
          alt="Connection Animation Studios logo"
          className="h-auto w-12"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
        <h1 className="santelia-script ml-4 text-2xl font-bold text-white">
          Connection Studios
        </h1>
      </Link>

      {/* Navigation (Right) */}
      <nav ref={navRef} className="flex gap-4 pr-0 text-xl sm:pr-5">
        <Link
          to="/join"
          className="px-4 text-purple-600 outline-2 hover:underline"
        >
          Join
        </Link>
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
  );
}
