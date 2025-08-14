import React, { useEffect, useRef, useState } from "react";

import "./App.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Project";
import { Skills } from "./components/Skill";
import { Awards } from "./components/Awards";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

/*
  Soham's Single-Page React Portfolio
  - Dark (black) background with bright neon accents (Cyberpunk: hot pink + aqua)
  - Sections: Home, About, Experience, Projects, Skills, Awards, Contact
  - Smooth scroll navigation
  - Background toggle: Particles / Animated Gradient
  - TailwindCSS classes for styling (use with a Tailwind-enabled environment)
*/

// ---- Simple Canvas Particles Background ----
const Particles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const count = Math.min(120, Math.floor((w * h) / 15000));
    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 1.8 + 0.7,
    }));

    const linkDist = 120; // connect lines within this distance

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // glow backdrop
      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, w, h);

      // particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // draw particle (aqua/pink mix)
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, "rgba(8,217,214,.9)");
        grad.addColorStop(1, "rgba(255,46,99,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // links
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i],
            b = particles[j];
          const dx = a.x - b.x,
            dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(102,252,241,${1 - d / linkDist})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
};

function App() {
  const [bgMode, setBgMode] = React.useState("particles");

  return (
    <div
      className={
        bgMode === "gradient" ? "gradient-bg min-h-screen" : "min-h-screen"
      }
    >
      {bgMode === "particles" && <Particles />}
      <Navbar />

      <main className="pt-20">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Awards />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;

// // ---- Background Toggle ----
// const BackgroundToggle = ({ mode, setMode }) => (
//   <div className="fixed bottom-4 right-4 z-50">
//     <div className="glass rounded-full p-1 flex gap-1 border border-white/10">
//       {[
//         { key: "particles", label: "Particles" },
//         { key: "gradient", label: "Gradient" },
//       ].map((opt) => (
//         <button
//           key={opt.key}
//           onClick={() => setMode(opt.key)}
//           className={`px-3 py-1.5 rounded-full text-sm transition ${
//             mode === opt.key
//               ? "bg-[var(--accent-2)] text-black"
//               : "text-white/80 hover:text-white"
//           }`}
//         >
//           {opt.label}
//         </button>
//       ))}
//     </div>
//   </div>
// );

// function App() {
//   const [bgMode, setBgMode] = useState("particles");

//   return (
//     <div
//       className={
//         bgMode === "gradient" ? "gradient-bg min-h-screen" : "min-h-screen"
//       }
//       style={{ background: "var(--bg)" }}
//     >
//       {bgMode === "particles" && <Particles />}
//       <Navbar />
//       {/* Background toggle button */}
//       <div className="fixed top-4 right-4 z-50">
//         <BackgroundToggle />
//       </div>
//       <main className="pt-20">
//         <Hero />
//         <About />
//         <Experience />
//         <Projects />
//         <Skills />
//         <Awards />
//         <Contact />
//         <Footer />
//       </main>
//     </div>
//   );
// }

// export default App;
