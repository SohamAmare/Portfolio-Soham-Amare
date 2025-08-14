import React from "react";
import { motion } from "framer-motion";

// ---- Section wrapper ----
export const Section = ({ id, title, icon: Icon, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-4 py-20 md:py-28">
    <motion.h2
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-2xl md:text-3xl font-semibold flex items-center gap-3 mb-8"
      style={{ color: "var(--txt)" }}
    >
      {Icon && <Icon className="text-[var(--accent-2)]" />} {title}
    </motion.h2>
    {children}
  </section>
);
