import React, { JSX } from "react";

interface TextProps {
  s: keyof typeof styles;
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements; // Allows dynamic elements like h1, h2, p, span
}

const styles = {
  h1: { style: "text-3xl sm:text-4xl", defaultAs: "h1" },
  h2: { style: "text-2xl sm:text-3xl font-bold", defaultAs: "h2" },
  sh: {
    style: "text-5xl sm:text-6xl font-bold text-purple-600",
    defaultAs: "h1",
  },
};

export function Text({ s, as, className = "", children }: TextProps) {
  const Tag = as || styles[s].defaultAs; // Default to the appropriate tag

  return <Tag className={`${styles[s].style} ${className}`}>{children}</Tag>;
}
