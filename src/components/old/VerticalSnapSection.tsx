import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

interface VerticalSnapSectionProps {
  children: React.ReactNode[];
}

export default function VerticalSnapSection({
  children,
}: VerticalSnapSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activePanel, setActivePanel] = useState(0);
  const panelCount = children.length;
  const isAnimating = useRef(false);
  const directionRef = useRef(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const direction = e.deltaY > 0 ? 1 : -1;

      const screenTop = window.scrollY;
      const screenHeight = window.innerHeight;
      const containerTop = containerRef.current?.offsetTop || 0;
      const containerHeight = screenHeight * panelCount;

      // Get height of the entire scrollable page
      const bodyHeight = document.body.scrollHeight;

      // We want to disable default scroll behavior if:
      // 1. The user is in the container at least halfway
      // They will get forced up if they scroll out from withing the container (later)

      const inTopContainer = screenTop + screenHeight / 2 > containerTop;
      const inBottomContainer =
        screenTop + screenHeight / 2 < containerTop + containerHeight;

      if (inTopContainer && inBottomContainer) {
        e.preventDefault();
      } else {
        return;
      }

      if (isAnimating.current) {
        if (direction === directionRef.current) {
          return;
        }
        gsap.killTweensOf(window);
      }

      directionRef.current = direction;

      // We only get to this point if:
      // 0. The user is within the container
      // 1. We are not animating,
      // 2. We are animating but the direction has changed
      let newPanel = activePanel + direction;

      if (newPanel === -1 || newPanel === panelCount) {
        newPanel = Math.max(-1, Math.min(panelCount, newPanel));
        // We are at the top or bottom of the container
        // We want to scroll the user to the top of the screen
        // and let the default behavior take over
        console.log("Escapeing:", newPanel);
        gsap.to(window, {
          scrollTo: {
            y: 0,
            autoKill: false,
          },
          duration: 0.7,
          ease: "power2.inOut",
          onComplete: () => {
            isAnimating.current = false;
          },
        });
        return;
      }

      newPanel = Math.max(-1, Math.min(panelCount, newPanel));

      console.log("New Panel: ", newPanel);
      isAnimating.current = true;
      setActivePanel(newPanel);
      gsap.to(window, {
        scrollTo: {
          y: (containerRef.current?.children[newPanel] as HTMLElement)
            .offsetTop,
          autoKill: false,
        },
        duration: 0.7,
        ease: "power2.inOut",
        onComplete: () => {
          isAnimating.current = false;
        },
      });
    };

    window.addEventListener("wheel", handleWheel, { passive: false }); // passive:false is required for preventDefault

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [activePanel, panelCount]);

  return (
    <>
      <div className="fixed debug bg-red-300 top-0 left-0 p-2">
        Active Pannel: {activePanel}
        Top of Screen: {window.scrollY}
        Screen Height: {document.body.scrollHeight}
      </div>
      <section ref={containerRef} className=" h-screen offset-hidden">
        {children.map((child, index) => (
          <div
            key={index}
            className="w-full h-full flex items-center justify-center"
          >
            {child}
          </div>
        ))}
      </section>
    </>
  );
}
