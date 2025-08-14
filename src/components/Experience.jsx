import React from "react";
import { Section } from "./Section";
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

// ---- Experience ----
export const Experience = () => (
  <Section id="experience" title="Experience" icon={Briefcase}>
    <div className="space-y-6">
      {/* Oracle */}
      <motion.div
        className="glass rounded-[var(--radius)] p-6 glow"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold" style={{ color: "var(--txt)" }}>
            Oracle Financial Services Software Limited — Project Intern
          </h3>
          <span className="text-xs px-2 py-1 rounded-full tag text-white/80">
            Jun 2025 – Aug 2025
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          {[
            "Oracle JET",
            "Oracle RAPID",
            "Spring Boot",
            "Oracle SQL Developer",
          ].map((s) => (
            <span key={s} className="tag px-2 py-1 rounded-full text-white/80">
              {s}
            </span>
          ))}
        </div>
        <ul className="mt-4 list-disc list-inside text-white/80 space-y-2 text-left">
          <li>
            Developed <b>Hierarchy Service</b>, a microservice for analytical
            operations and dimensional metadata management, supporting Business
            Intelligence and Parent–Child hierarchy types.
          </li>
          <li>
            Designed & implemented the <b>Hierarchy Details Page</b> UI from
            scratch using Oracle JET & RAPID with an intuitive, responsive,
            insight-driven UX for hierarchy management.
          </li>
          <li>
            Integrated REST APIs with Spring Boot backend, optimized DB queries,
            and fixed bugs to enable real-time metadata retrieval and improve
            data accuracy.
          </li>
        </ul>
      </motion.div>

      {/* Ivixia */}
      <motion.div
        className="glass rounded-[var(--radius)] p-6 glow"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold" style={{ color: "var(--txt)" }}>
            Ivixia Tech Labs — Web Designer
          </h3>
          <span className="text-xs px-2 py-1 rounded-full tag text-white/80">
            Dec 2024 – Jan 2025
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          {["HTML", "CSS", "JavaScript", "Bootstrap", "PHP"].map((s) => (
            <span key={s} className="tag px-2 py-1 rounded-full text-white/80">
              {s}
            </span>
          ))}
        </div>
        <ul className="mt-4 list-disc list-inside text-white/80 space-y-2 text-left">
          <li>
            Designed and developed the frontend for two fully responsive quiz
            game websites with optimal UI/UX.
          </li>
          <li>
            Leveraged PHP, HTML, CSS, JS, and Bootstrap; strengthened creative
            UI/UX, time management, and teamwork.
          </li>
        </ul>
      </motion.div>
    </div>
  </Section>
);
