import React from "react";

// ---- Skills ----
export const SkillGroup = ({ title, items }) => (
  <div className="glass rounded-[var(--radius)] p-6 glow">
    <h4 className="font-semibold mb-3" style={{ color: "var(--txt)" }}>
      {title}
    </h4>
    <div className="flex flex-wrap gap-2">
      {items.map((s) => (
        <span
          key={s}
          className="tag px-3 py-1 rounded-full text-white/90 hover:text-white hover:border-white/30 transition text-sm"
        >
          {s}
        </span>
      ))}
    </div>
  </div>
);
