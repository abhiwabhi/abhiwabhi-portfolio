"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DoodleBoxProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export function DoodleBox({ children, className, title }: DoodleBoxProps) {
  return (
    <div className={cn("relative p-6 doodle-border bg-white/10 backdrop-blur-sm doodle-shadow", className)}>
      {title && (
        <h3 className="absolute -top-4 left-4 bg-white px-2 py-1 text-ocean-deep text-lg font-bold doodle-border -rotate-2">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

interface PlaceholderProps {
  label: string;
  className?: string;
  aspectRatio?: "square" | "video" | "portrait";
}

export function Placeholder({ label, className, aspectRatio = "square" }: PlaceholderProps) {
  const aspectClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
  };

  return (
    <div className={cn(
      "flex items-center justify-center border-2 border-dashed border-current/30 rounded-lg p-4 bg-white/5",
      aspectClasses[aspectRatio],
      className
    )}>
      <img
  src="/assets/images/abhishek.jpeg"
  alt="Abhishek Singh"
  className="w-full h-full object-cover rounded-md"
/>
    </div>
  );
}
