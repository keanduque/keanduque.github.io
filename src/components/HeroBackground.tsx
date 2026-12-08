import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const PARTICLE_COUNT = 80;
    const CONNECTION_DISTANCE = 150;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const particles: Particle[] = [];

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Initialise particles
    const initialiseParticles = () => {
      particles.length = 0;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };

    // Draw particles and connecting lines
    const draw = (shouldMove: boolean) => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (shouldMove) {
          particle.x += particle.speedX;
          particle.y += particle.speedY;

          if (particle.x < 0 || particle.x > width) {
            particle.speedX *= -1;
          }

          if (particle.y < 0 || particle.y > height) {
            particle.speedY *= -1;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(16, 185, 129, ${particle.opacity})`;
        ctx.fill();

        // Draw connections
        for (let j = index + 1; j < particles.length; j++) {
          const dx = particles[j].x - particle.x;
          const dy = particles[j].y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < CONNECTION_DISTANCE) {
            ctx.beginPath();

            ctx.strokeStyle = `rgba(16, 185, 129, ${
              0.15 * (1 - distance / CONNECTION_DISTANCE)
            })`;

            ctx.lineWidth = 1;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });
    };

    // Animation loop
    const animate = () => {
      draw(true);
      animationFrameId = requestAnimationFrame(animate);
    };

    // Match canvas dimensions to the hero section
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initialiseParticles();
      draw(false);
    };

    // Start or stop animation based on accessibility preference
    const updateAnimation = () => {
      cancelAnimationFrame(animationFrameId);

      if (reducedMotion.matches) {
        draw(false);
      } else {
        animate();
      }
    };

    handleResize();
    updateAnimation();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    reducedMotion.addEventListener("change", updateAnimation);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      reducedMotion.removeEventListener("change", updateAnimation);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Animated particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent" />

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent" />
    </div>
  );
}
