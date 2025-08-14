import React from "react";
import { Section } from "./Section";
import { Wrench } from "lucide-react";
import { SkillGroup } from "./SkillGroup";

export const Skills = () => (
  <Section id="skills" title="Technical Skills" icon={Wrench}>
    <div className="grid md:grid-cols-2 gap-6">
      <SkillGroup
        title="Frontend"
        items={[
          "Oracle JET",
          "Oracle RAPID",
          "React.js",
          "Tailwind CSS",
          "HTML",
          "CSS",
          "DaisyUI",
        ]}
      />
      <SkillGroup
        title="Backend"
        items={[
          "Spring Boot",
          "Node.js",
          "Express.js",
          "REST API",
          "Socket.IO",
          "Bcrypt",
          "JWT",
        ]}
      />
      <SkillGroup
        title="Databases"
        items={["MongoDB", "MySQL", "Oracle SQL Developer"]}
      />
      <SkillGroup
        title="Languages & Tools"
        items={["Java", "Git", "GitHub", "Postman"]}
      />
    </div>
  </Section>
);
