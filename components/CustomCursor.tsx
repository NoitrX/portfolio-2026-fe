"use client";
import React, { useEffect, useRef } from "react";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  // Posisi Cursor / Mouse Asli
  const mousePos = useRef({ x: 0, y: 0 });
  const outlinePos = useRef({ x: 0, y: 0 });

  const delay = 0.015;
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Update Posisi Dotnya
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const animateOutline = () => {
      outlinePos.current.x +=
        (mousePos.current.x - outlinePos.current.x) * delay;
      outlinePos.current.y +=
        (mousePos.current.y - outlinePos.current.y) * delay;

      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate(${outlinePos.current.x}px, ${outlinePos.current.y}px)`;
      }

      requestAnimationFrame(animateOutline);
    };

    window.addEventListener("mousemove", handleMouseMove);
    const animationId = requestAnimationFrame(animateOutline);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div
        ref={outlineRef}
        className="fixed top-0 left-0 w-10 h-10 border border-[#ccff00] rounded-full pointer-events-none z-[9999999999] mix-blend-difference"
        style={{
          marginTop: "-20px",
          marginLeft: "-20px",
          transition: "opacity 0.3s ease",
        }}
      />

      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-3 h-3 bg-[#ccff00] rounded-full pointer-events-none z-[9999999999] mix-blend-difference"
        style={{
          marginTop: "-6px",
          marginLeft: "-6px",
        }}
      />
    </>
  );
};


export default CustomCursor