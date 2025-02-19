import Header from "@/sections/Header";
import { ReactNode, useRef } from "react";
import { LocomotiveScrollProvider } from "react-locomotive-scroll";
import { useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
  fixedHeader?: boolean;
}

export default function Layout({ children, fixedHeader = false }: LayoutProps) {
  const containerRef = useRef(null);
  const location = useLocation();

  return (
    <>
      <Header fixedHeader={fixedHeader} />
      <LocomotiveScrollProvider
        watch={[location.pathname]}
        options={{
          smooth: true,
          lerp: 1,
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
