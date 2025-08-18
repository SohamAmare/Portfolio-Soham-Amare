import { ArrowRight } from "lucide-react";
import React, { useEffect, useState } from "react";

// ---- Navbar ----
const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 w-full z-40 transition-all ${
        scrolled
          ? "bg-[rgba(10,10,10,0.7)]/70 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a
          href="#home"
          className="text-lg font-semibold tracking-wide"
          style={{ color: "var(--txt)" }}
        >
          <span className="text-[var(--accent)]">Soham</span> Amare
        </a>
        <nav className="hidden md:flex gap-6">
          {navItems.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              className="text-sm text-white/80 hover:text-[var(--accent)] transition-colors"
            >
              {i.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="md:inline-flex hidden items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-black font-medium hover:opacity-90 transition shadow"
          // className="md:inline-flex hidden items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-black font-medium hover:opacity-90 transition shadow"
          style={{ boxShadow: "var(--shadow)" }}
        >
          Contact <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
};
