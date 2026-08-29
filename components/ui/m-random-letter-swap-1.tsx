"use client";

import { useEffect, useState } from "react";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

type RandomLetterSwapProps = {
  label: string;
  href?: string;
  highlight?: boolean;
  className?: string;
  textClassName?: string;
  hoverTextClassName?: string;
  backgroundClassName?: string;
  hoverBackgroundColor?: string;
  letterSpacing?: string;
  scrambleSpeed?: number;
  scrambleDuration?: number;
  revealOpacity?: number;
};

function createScramble(label: string) {
  return label
    .split("")
    .map((char) => {
      if (!/[A-Za-z0-9]/.test(char)) return char;
      return letters[Math.floor(Math.random() * letters.length)];
    })
    .join("");
}

export default function RandomLetterSwap({
  label,
  href = "#",
  highlight = false,
  className = "",
  textClassName = "",
  hoverTextClassName = "",
  backgroundClassName = "",
  hoverBackgroundColor,
  letterSpacing = "-0.08em",
  scrambleSpeed = 130,
  scrambleDuration = 800,
  revealOpacity = 0.12,
}: RandomLetterSwapProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [scrambledLabel, setScrambledLabel] = useState(label);

  useEffect(() => {
    if (!isHovered) return;

    const interval = window.setInterval(() => {
      setScrambledLabel(createScramble(label));
    }, scrambleSpeed);

    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      setScrambledLabel(label);
    }, scrambleDuration);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [isHovered, label, scrambleDuration, scrambleSpeed]);

  const baseClassName =
    "group relative inline-flex h-[36px] items-center justify-center overflow-hidden border-0 font-[900] text-[#111111] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" +
    (highlight
      ? " px-4"
      : " px-1.5") +
    (className ? ` ${className}` : "");

  const textBaseClassName =
    "relative z-10 block origin-bottom transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-hover:opacity-0" +
    (textClassName ? ` ${textClassName}` : "");

  const hoverTextBaseClassName =
    "absolute inset-0 z-10 flex items-center justify-center origin-top translate-y-full opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100" +
    (highlight ? " text-[#b9f95a]" : " text-[#f7f7f7]") +
    (hoverTextClassName ? ` ${hoverTextClassName}` : "");

  const backgroundBaseClassName =
    "absolute inset-y-0 left-1/2 z-0 w-[120%] -translate-x-1/2 origin-center scale-x-0 bg-[#111111] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" +
    (backgroundClassName ? ` ${backgroundClassName}` : "");

  const hoverBackgroundStyle = {
    opacity: isHovered ? revealOpacity : 0,
    backgroundColor:
      hoverBackgroundColor ??
      (highlight ? "rgba(17, 17, 17, 0.96)" : "rgba(17, 17, 17, 0.92)"),
  };

  return (
    <a
      href={href}
      className={baseClassName}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setScrambledLabel(label);
      }}
    >
      <span className={textBaseClassName} style={{ letterSpacing }}>
        {scrambledLabel}
      </span>

      <span className={backgroundBaseClassName} style={hoverBackgroundStyle} />

      <span className={hoverTextBaseClassName} style={{ letterSpacing }}>
        {scrambledLabel}
      </span>
    </a>
  );
}

export function RandomLetterSwapNav() {
  const navItems = [
    { label: "Projects", href: "#projects" },
    { label: "Info", href: "#info" },
    { label: "Start a Project", href: "#start-project", highlight: true },
  ];

  return (
    <nav className="flex items-center justify-between gap-4 bg-[#eeeeee] px-4 py-0 sm:px-5 lg:px-7">
      <div className="text-[16px] font-[900] uppercase tracking-[-0.08em] text-[#111111] sm:text-[12px]">
        <span className="text-[16px] tracking-[-0.08em]">MXM DESIGN STUDIO</span>
      </div>

      <div className="hidden h-full items-center gap-[12px] text-[16px] font-[900] uppercase tracking-[-0.12em] text-[#111111] md:flex">
        {navItems.map((item) => (
          <RandomLetterSwap
            key={item.label}
            label={item.label}
            href={item.href}
            highlight={item.highlight}
            letterSpacing="-0.08em"
            className={item.highlight ? "px-4" : "px-1.5"}
          />
        ))}
      </div>
    </nav>
  );
}
