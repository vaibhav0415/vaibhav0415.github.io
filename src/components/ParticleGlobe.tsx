"use client";

import { useEffect, useRef } from "react";
import { rotate, spherePoints } from "@/lib/sphere";

const points = spherePoints(420);

/** A slowly spinning 3D dot globe that leans towards the pointer. */
export function ParticleGlobe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !window.matchMedia) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    let yaw = 0;
    let frame = 0;

    const draw = () => {
      const size = canvas.clientWidth * window.devicePixelRatio;
      // Setting the size also clears the canvas.
      canvas.width = canvas.height = size;
      context.fillStyle = getComputedStyle(canvas).color;
      for (const point of points) {
        const { x, y, z } = rotate(point, yaw + pointer.x, 0.3 + pointer.y);
        const depth = (z + 2) / 3; // nearer dots are bigger and brighter
        context.globalAlpha = depth * depth;
        context.beginPath();
        context.arc(size / 2 + x * size * 0.46, size / 2 + y * size * 0.46, depth * size * 0.007, 0, Math.PI * 2);
        context.fill();
      }
    };

    const animate = () => {
      yaw += 0.003;
      draw();
      frame = requestAnimationFrame(animate);
    };

    if (still) {
      draw();
      // No animation loop here, so redraw when the theme class changes.
      const themeObserver = new MutationObserver(draw);
      themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
      return () => themeObserver.disconnect();
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.8;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * -0.6;
    };
    // Only animate while the globe is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) animate();
    });
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
