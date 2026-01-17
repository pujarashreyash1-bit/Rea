import React, { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import "./preloader.css";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);

  const particles = useMemo(() => {
    const particleTargets = [
      { x: 0, y: -80, color: "#FF8A00" },
      { x: -56, y: -32, color: "#FF8A00" },
      { x: 56, y: -32, color: "#FF4D4D" },
      { x: 80, y: 0, color: "#FF00E5" },
      { x: 56, y: 32, color: "#9D00FF" },
      { x: 0, y: 80, color: "#0094FF" },
      { x: -56, y: 32, color: "#00E0FF" },
      { x: -80, y: 0, color: "#70FF00" },
    ];

    return Array.from({ length: 60 }, (_, i) => {
      const initialX = (Math.random() - 0.5) * 1400;
      const initialY = (Math.random() - 0.5) * 1400;

      const target = particleTargets[i % particleTargets.length];

      return {
        id: i,
        initialX,
        initialY,
        targetX: target.x,
        targetY: target.y,
        color: target.color,
      };
    });
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline();

    // set initial particle positions
    particles.forEach((p) => {
      gsap.set(`[data-particle="${p.id}"]`, {
        x: p.initialX,
        y: p.initialY,
        opacity: 1,
        scale: 1,
      });
    });

    // hide logo initially
    gsap.set(".logoSymbol", {
      scale: 0,
      opacity: 0,
      visibility: "hidden",
      transformOrigin: "center",
    });

    // STAGE 1: particles gather into circle
    particles.forEach((p) => {
      tl.to(
        `[data-particle="${p.id}"]`,
        {
          x: p.targetX,
          y: p.targetY,
          duration: 2,
          ease: "power2.inOut",
        },
        0
      );
    });

    // STAGE 2: particles fade out
    tl.to(
      ".particle",
      {
        opacity: 0,
        scale: 0.5,
        duration: 0.3,
        ease: "power2.out",
      },
      2
    );

    // STAGE 3: logo appears
tl.to(
  ".logoSymbol",
  {
    scale: 1.15, // directly grows bigger
    opacity: 1,
    visibility: "visible",
    duration: 1,
    ease: "power3.out", // smooth zoom
  },
  2.1
);

      // STAGE 5: slide up and finish
    tl.to(
      containerRef.current,
      {
        y: "-100%",
        duration: 1,
        ease: "power3.inOut",
        onComplete: () => {
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 100);
        },
      },
      ">0.2"
    );

    return () => {
      tl.kill();
    };
  }, [particles, onComplete]);

  return (
    <section className="preloaderContainer" ref={containerRef}>
      {/* Particles */}
      <div className="particleContainer">
        {particles.map((p) => (
          <div
            key={p.id}
            data-particle={p.id}
            className="particle"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </div>

      {/* Logo */}
      <div className="logoContainer">
        <div className="logoSymbol">
          <img src="/logo.png" alt="Logo" className="logoImage" />
        </div>
      </div>
    </section>
  );
}
