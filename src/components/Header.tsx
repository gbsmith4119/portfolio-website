import ConLogo from "@/assets/ConLogo.svg";
import { Link } from "react-router-dom";

interface HeaderProps {
  fixedHeader?: boolean;
}

export default function Header({ fixedHeader }: HeaderProps) {
  return (
    <header
      className={`bg-gradient-to-r from-purple to-yellow w-full flex flex-col sm:flex-row items-center justify-between p-3 sm:p-4 ${
        fixedHeader ? "fixed" : ""
      }`}
    >
      {/* Logo & Title (Left) */}
      <Link to="/" className="flex items-center pb-2 sm:pb-0 sm:pl-5">
        <img
          src={ConLogo}
          alt="Connection Animation Studios logo"
          className="h-auto w-12"
        />
        <h1 className="text-2xl font-bold ml-4">Connection Studios</h1>
      </Link>

      {/* Navigation (Right) */}
      <nav className="flex gap-4 text-xl pr-0 sm:pr-5">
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
