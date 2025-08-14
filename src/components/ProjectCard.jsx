import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

// ---- Projects ----
export const ProjectCard = ({
  title,
  desc,
  stack = [],
  viewHref = "#",
  codeHref = "#",
}) => (
  <motion.div
    className="glass rounded-[var(--radius)] p-6 hover:glow transition"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <h3 className="text-lg font-semibold" style={{ color: "var(--txt)" }}>
      {title}
    </h3>
    <p className="text-white/80 mt-2">{desc}</p>
    <div className="mt-3 flex flex-wrap gap-2 text-xs">
      {stack.map((s) => (
        <span key={s} className="tag px-2 py-1 rounded-full text-white/80">
          {s}
        </span>
      ))}
    </div>
    <div className="mt-4 flex gap-3">
      <a
        href={viewHref}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30 transition"
      >
        <ExternalLink size={16} /> View
      </a>
      <a
        href={codeHref}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--accent-2)] text-black font-medium hover:opacity-90 transition"
      >
        <Github size={16} /> GitHub
      </a>
    </div>
  </motion.div>
);
