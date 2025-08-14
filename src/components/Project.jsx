import React from "react";
import { Section } from "./Section";
import { Code2 } from "lucide-react";
import { ProjectCard } from "./ProjectCard";

export const Projects = () => (
  <Section id="projects" title="Projects" icon={Code2}>
    <div className="grid md:grid-cols-2 gap-6">
      <ProjectCard
        title="Coloquio"
        desc="Real-time chat platform supporting instant messaging with <100ms latency. Profile system with 32 themes. Optimized backend & DB to handle 100+ concurrent users."
        stack={[
          "MongoDB",
          "Express",
          "React",
          "Node.js",
          "Socket.IO",
          "Tailwind",
          "DaisyUI",
        ]}
        viewHref="https://fullstack-chat-app-r5ca.onrender.com/" /* TODO: add live link */
        codeHref="https://github.com/SohamAmare/fullstack-chat-app" /* TODO: add GitHub link */
      />
      <ProjectCard
        title="Money-Memo"
        desc="Web-based expense management with real-time expense monitoring, supports efficient personal finance tracking and budgeting, data visualization, and secure JWT-based authorization."
        stack={["React", "Tailwind", "Node.js", "Express", "MongoDB", "JWT"]}
        viewHref="https://money-memo-frontend.vercel.app/" /* TODO: add live link */
        codeHref="https://github.com/SohamAmare/money-memo-frontend" /* TODO: add GitHub link */
      />
    </div>
  </Section>
);
