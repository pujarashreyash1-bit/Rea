import React, { useEffect, useRef } from "react";

export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];

    const rand = (min, max) => Math.random() * (max - min) + min;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticles = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      const cx = w / 2;
      const cy = h / 2;

      // density similar to video (responsive)
      const count = Math.min(140, Math.floor(w / 6));

      const maxRadius = Math.min(w, h) * 0.38;
      const minRadius = Math.min(w, h) * 0.08;

      particles = Array.from({ length: count }, () => {
        const radius = rand(minRadius, maxRadius);
        const angle = rand(0, Math.PI * 2);

        return {
          angle,
          radius,
          speed: rand(0.0015, 0.006), // smooth orbit speed
          size: rand(0.8, 2.2),
          alpha: rand(0.15, 0.75),
          twinkle: rand(0.002, 0.01), // blinking speed
          phase: rand(0, Math.PI * 2),
        };
      });
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // soft center glow like your video
      ctx.beginPath();
      ctx.arc(cx, cy, 220, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(120, 200, 255, 0.05)";
      ctx.fill();

      for (let p of particles) {
        // orbit movement
        p.angle += p.speed;

        // small breathing motion (organic)
        const breathe = Math.sin(p.angle * 2) * 0.6;
        const r = p.radius + breathe;

        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r;

        // twinkle effect (brightness pulsing)
        p.phase += p.twinkle;
        const tw = (Math.sin(p.phase) + 1) / 2; // 0..1
        const a = p.alpha * (0.55 + tw * 0.45);

        // glow dot
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 245, 255, ${a})`; // bluish-white
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();

    const onResize = () => {
      resize();
      createParticles();
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particlesCanvas" />;
}
