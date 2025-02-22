import ConLogo from "@/assets/ConLogo.svg";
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
        }
      );
    }
  }, []);

  return (
    <header
      ref={headerRef}
      className={`z-10 backdrop-blur-sm bg-gradient-to-r from-purple/90 to-yellow/80 w-full flex flex-col sm:flex-row items-center justify-between p-3 sm:p-4 ${
        fixedHeader ? "fixed" : ""
      }`}
    >
      {/* Logo & Title (Left) */}
      <Link to="/" className="flex items-center pb-2 sm:pb-0 sm:pl-5">
        <img
          src={ConLogo}
          alt="Connection Animation Studios logo"
          className="h-auto w-12"
          style={{ filter: "brightness(0) saturate(100%) invert(100%)" }}
        />
        <h1 className="text-2xl font-bold text-white ml-4 santelia-script">
          Connection Studios
        </h1>
      </Link>

      {/* Navigation (Right) */}
      <nav ref={navRef} className="flex gap-4 text-xl pr-0 sm:pr-5">
        <Link
          to="/join"
          className="hover:underline text-purple-600 px-4 outline-2"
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
