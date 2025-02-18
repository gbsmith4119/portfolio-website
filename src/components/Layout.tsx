import Header from "@/sections/Header";
import { ReactNode, useRef } from "react";
import { LocomotiveScrollProvider } from "react-locomotive-scroll";

interface LayoutProps {
  children: ReactNode;
  fixedHeader?: boolean;
}

export default function Layout({ children, fixedHeader = false }: LayoutProps) {
  const containerRef = useRef(null);

  return (
    <>
      <Header fixedHeader={fixedHeader} />
      <LocomotiveScrollProvider
        options={{
          smooth: true,
          // ... all available Locomotive Scroll instance options
        }}
        containerRef={containerRef}
      >
        <div
          data-scroll-container
          ref={containerRef}
          className={`flex flex-col min-h-screen min-w-screen overflow-x text-near-black ${
            fixedHeader ? "" : ""
          }`}
        >
          <div>{children}</div>
        </div>
      </LocomotiveScrollProvider>
    </>
  );
}
