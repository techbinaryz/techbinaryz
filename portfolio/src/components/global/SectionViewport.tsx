"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SectionViewportProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Offset subtracted from the viewport height (e.g. header height).
   * Defaults to 0. Pass a pixel value like 80 to leave room for a fixed header.
   */
  offset?: number;
  /**
   * When true the section is exactly `vh - offset` tall (overflow hidden).
   * When false (default) the section uses `vh - offset` as a minimum height,
   * allowing content to grow beyond it if needed.
   */
  exact?: boolean;
}

/**
 * SectionViewport
 *
 * Wraps a section and sizes it to the current window viewport height.
 * Recalculates on resize so the height stays accurate even if the user
 * resizes the browser or rotates a mobile device.
 */
export default function SectionViewport({
  children,
  className,
  offset = 0,
  exact = false,
}: SectionViewportProps) {
  const [height, setHeight] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() {
      setHeight(window.innerHeight - offset);
    }

    update();

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [offset]);

  return (
    <div
      ref={ref}
      className={cn("w-full", className)}
      style={
        height !== null
          ? exact
            ? { height, overflow: "hidden" }
            : { minHeight: height }
          : undefined
      }
    >
      {children}
    </div>
  );
}
