import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Link2,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
// ---- Hero ----
export const Hero = () => (
  <section
    id="home"
    className="relative flex items-center justify-center min-h-[88vh] text-center px-4"
  >
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1
          className="text-4xl md:text-6xl font-bold tracking-tight"
          style={{ color: "var(--txt)" }}
        >
          Soham Amare
        </h1>
        <p className="mt-3 text-lg md:text-xl text-white/80">
          Building impactful software with scalable architectures and a passion
          for problem-solving.
        </p>
      </motion.div>

      <motion.div
        className="mt-8 flex flex-wrap gap-3 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <a
          // href="mailto:amaresoham@gmail.com"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=amaresoham@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="glass glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:text-white transition"
        >
          <Mail size={16} /> amaresoham@gmail.com
        </a>
        <a
          href="tel:+917045054597"
          className="glass glow inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:text-white transition"
        >
          <Phone size={16} /> +91 7045054597
        </a>
        {/* TODO: Replace # with actual profile links */}
        <a
          href="https://www.linkedin.com/in/soham-amare-6abb31250/"
          className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:text-white transition"
        >
          <Linkedin size={16} /> LinkedIn
        </a>
        <a
          href="https://github.com/SohamAmare"
          className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:text-white transition"
        >
          <Github size={16} /> GitHub
        </a>
        <a
          href="https://leetcode.com/u/sohamamare07/"
          className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 hover:text-white transition"
        >
          <Link2 size={16} /> LeetCode
        </a>
      </motion.div>

      <div className="mt-10 flex items-center justify-center gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--accent)] text-black font-semibold hover:opacity-90 transition shadow"
          style={{ boxShadow: "var(--shadow)" }}
        >
          View Projects <ArrowRight size={18} />
        </a>
        <a
          href="#experience"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30 transition"
        >
          Explore Experience
        </a>
        <a
          href="https://codolio.com/profile/Soham_Amare"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30 transition"
        >
          Coding Dashboard
        </a>
      </div>

      <div className="mt-12 animate-bounce text-white/60 text-sm flex items-center justify-center gap-2">
        <Sparkles className="text-[var(--accent-2)]" size={20} /> Scroll for
        more
      </div>
    </div>
  </section>
);
