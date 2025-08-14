import React from "react";
import { Section } from "./Section";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

// ---- About / Education ----
export const About = () => (
  <Section id="about" title="About & Education" icon={GraduationCap}>
    <div className="grid md:grid-cols-3 gap-6">
      <motion.div
        className="md:col-span-2 glass rounded-[var(--radius)] p-6"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3
          className="text-lg font-semibold mb-2"
          style={{ color: "var(--txt)" }}
        >
          About
        </h3>
        <p className="text-white/80 leading-relaxed">
          I'm a final-year Information Technology student passionate about web
          development, clean UI, and scalable backend systems. I love building
          real-time experiences, microservices, and data-driven features that
          feel fast and reliable.
        </p>
      </motion.div>
      <motion.div
        className="glass rounded-[var(--radius)] p-6"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3
          className="text-lg font-semibold mb-2"
          style={{ color: "var(--txt)" }}
        >
          Education
        </h3>
        <p className="text-white/90 font-medium">
          Thadomal Shahani Engineering College, Mumbai
        </p>
        <p className="text-white/60">
          Bachelor of Engineering in Information Technology
        </p>
        <p className="text-white/60">
          2022 – 2026 • CGPA: <span className="text-[var(--accent)]">8.98</span>
        </p>
      </motion.div>
    </div>
  </Section>
);
