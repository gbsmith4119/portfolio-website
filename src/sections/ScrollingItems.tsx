import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Item({ id, name, onClick }) {
  return (
    <div
      id={id}
      className="w-screen min-w-screen text-6xl text-center flex justify-center items-center"
      onClick={() => onClick(id)}
    >
      {name}
    </div>
  );
}

export default function ScrollingItems() {
  const containerRef = useRef(null);
  const items = [
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" },
    { id: 4, name: "Item 4" },
    { id: 5, name: "Item 5" },
  ];

  const handleClick = (id) => {
    console.log("Clicked:", id);
  };

  useEffect(() => {
    // Set up the horizontal scroll
    const panels = gsap.utils.toArray(".panel");

    gsap.to(panels, {
      xPercent: -100 * (panels.length - 1), // slide through all panels
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true, // pin the container
        scrub: 1, // smooth scrubbing
        snap: 1 / (panels.length - 1), // optional snap to each item
        end: () =>
          `+=${containerRef.current.offsetWidth * (panels.length - 1)}`,
      },
    });
  }, []);

  return (
    <div ref={containerRef} className="flex overflow-x-hidden">
      <Item id="1" name="Item 1" onClick={handleClick} />
      <Item id="2" name="Item 2" onClick={handleClick} />
      <Item id="3" name="Item 3" onClick={handleClick} />
      <Item id="4" name="Item 4" onClick={handleClick} />
      <Item id="5" name="Item 5" onClick={handleClick} />
    </div>
  );
}
