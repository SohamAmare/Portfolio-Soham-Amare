import React from "react";
import { Section } from "./Section";
import { Award, ExternalLink } from "lucide-react";

// ---- Awards ----
export const Awards = () => (
  <Section id="awards" title="Honors & Awards" icon={Award}>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="glass rounded-[var(--radius)] p-6">
        <h4 className="text-lg font-semibold" style={{ color: "var(--txt)" }}>
          Certificate of Excellence — JAVAGENIX’23
        </h4>
        <p className="text-white/60 text-sm">
          Oct 2023 • Thadomal Shahani Engineering College
        </p>
        <p className="text-white/80 mt-2">
          {/* Runner-up for an outstanding Java-based project. */}
          For showing extraordinary skills in building a Java-based project and
          securing the position of{" "}
          <span className="text-[var(--accent)]">RUNNER-UP</span> in
          JAVAGENIX'23.
        </p>
        <a
          href="https://drive.google.com/file/d/1EkHTG6cI85zk_nAA1jEo6xGCZHrHxZkh/view?usp=sharing"
          className="inline-flex items-center gap-2 mt-3 text-[var(--accent-2)] hover:underline"
        >
          <ExternalLink size={16} /> View
        </a>
      </div>
      <div className="glass rounded-[var(--radius)] p-6">
        <h4 className="text-lg font-semibold" style={{ color: "var(--txt)" }}>
          Ideathon — WIET
        </h4>
        <p className="text-white/60 text-sm">
          Oct 2024 • Watumull Institute of Engineering & Technology
        </p>
        <p className="text-white/80 mt-2">
          Secured{" "}
          <span className="text-[var(--accent)]">
            2<sup>nd</sup>
          </span>{" "}
          position showcasing innovative problem-solving in a competitive
          environment.
        </p>
        <a
          href="https://drive.google.com/file/d/1SXWJ2rxeRjvK5oqtCLUq0ow6wm5kulcZ/view?usp=drive_link"
          className="inline-flex items-center gap-2 mt-3 text-[var(--accent-2)] hover:underline"
        >
          <ExternalLink size={16} /> View
        </a>
      </div>
    </div>
  </Section>
);
