"use client";

import { useState } from "react";

type ParallaxHeroImagesProps = {
  images: string[];
  variant?: "edge-focus" | "center-focus";
  className?: string;
};

export function ParallaxHeroImages({
  images,
  variant = "edge-focus",
  className = "",
}: ParallaxHeroImagesProps) {
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  if (!images.length) return null;

  const isEdgeFocus = variant === "edge-focus";

  return (
    <div
      className={`relative h-[420px] w-full overflow-hidden sm:h-[480px] md:h-[560px] lg:h-[700px] ${className}`.trim()}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width,
          y: (event.clientY - rect.top) / rect.height,
        });
      }}
      onMouseLeave={() => setPointer({ x: 0.5, y: 0.5 })}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.24),transparent_52%)]" />

      {images.map((image, index) => {
        const depth = index - (images.length - 1) / 2;
        const offsetX = (pointer.x - 0.5) * (isEdgeFocus ? 30 : 22) * (depth + 1);
        const offsetY = (pointer.y - 0.5) * (isEdgeFocus ? 20 : 14) * (depth + 1);
        const scale = 1 + Math.abs(depth) * 0.06;
        const rotate = (pointer.x - 0.5) * (isEdgeFocus ? 8 : 6) * (depth + 1);
        const width = isEdgeFocus
          ? `${42 + (index % 3) * 12}%`
          : `${50 + (index % 2) * 8}%`;
        const height = isEdgeFocus
          ? `${52 + (index % 3) * 14}%`
          : `${60 + (index % 2) * 10}%`;
        const left = isEdgeFocus
          ? `${8 + ((index % 3) * 28) + (depth > 0 ? 6 : 0)}%`
          : `${18 + (index % 3) * 16}%`;
        const top = isEdgeFocus
          ? `${16 + (index % 2) * 18}%`
          : `${12 + (index % 3) * 16}%`;

        return (
          <div
            key={`${image}-${index}`}
            className="absolute overflow-hidden rounded-[28px] border border-white/25 bg-[#d9d9d9] shadow-[0_25px_80px_rgba(0,0,0,0.22)]"
            style={{
              width,
              height,
              left,
              top,
              transform: `translate(${offsetX}px, ${offsetY}px) rotate(${rotate}deg) scale(${scale})`,
              transition: "transform 0.5s ease-out",
            }}
          >
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover"
              style={{
                filter: index % 2 === 0 ? "saturate(1.1) contrast(1.04)" : "saturate(1.15) contrast(1.08)",
                transform: `scale(${1.06 + Math.abs(depth) * 0.04})`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
