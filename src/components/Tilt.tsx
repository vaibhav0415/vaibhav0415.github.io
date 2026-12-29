"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

const MAX_DEGREES = 7;

/** Tilts its content in 3D towards the mouse. Off for touch and reduced motion. */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const element = ref.current!;
        gsap.set(element, { transformPerspective: 900 });
        const tiltX = gsap.quickTo(element, "rotationX", { duration: 0.4 });
        const tiltY = gsap.quickTo(element, "rotationY", { duration: 0.4 });

        const move = (event: PointerEvent) => {
          const box = element.getBoundingClientRect();
          tiltY(((event.clientX - box.left) / box.width - 0.5) * 2 * MAX_DEGREES);
          tiltX(((event.clientY - box.top) / box.height - 0.5) * -2 * MAX_DEGREES);
        };
        const reset = () => {
          tiltX(0);
          tiltY(0);
        };

        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", reset);
        return () => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", reset);
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="h-full">
      {children}
    </div>
  );
}
