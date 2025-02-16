import Header from "@/components/Header";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  fixedHeader?: boolean; // New prop to control fixed vs normal header
}

export default function Layout({ children, fixedHeader = false }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen text-near-black">
      <Header fixedHeader={fixedHeader} />
      <div className={`${fixedHeader ? "pt-100" : ""}`}>{children}</div>
    </div>
  );
}
