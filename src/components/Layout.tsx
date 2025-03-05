import Header from "@/components/Header";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  fixedHeader?: boolean;
}

export default function Layout({ children, fixedHeader = false }: LayoutProps) {
  return (
    <>
      <Header fixedHeader={fixedHeader} />
      <div>{children}</div>
    </>
  );
}
