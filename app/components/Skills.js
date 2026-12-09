
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Monitor,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    icon: <Code2 />,
    title: "Frontend Development",
    description: "Building modern web interfaces",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
    ],
  },
  {
    icon: <Palette />,
    title: "Styling & UI",
    description: "Creating attractive user interfaces",
    skills: [
      "Bootstrap",
      "SCSS",
      "Responsive Design",
      "CSS Animations",
    ],
  },
  {
    icon: <Monitor />,
    title: "CMS & Platforms",
    description: "Website management and customization",
    skills: [
      "WordPress",
      "Custom Themes",
      "CMS Integration",
    ],
  },
  {
    icon: <Database />,
    title: "Backend & Database",
    description: "Working with application data",
    skills: [
      "REST APIs",
      "Node.js Basics",
      "Express Basics",
      "MongoDB Basics",
    ],
  },
  {
    icon: <Wrench />,
    title: "Tools & Workflow",
    description: "Development and collaboration tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Chrome DevTools",
      "npm",
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-label">02 / TECHNICAL EXPERTISE</div>

      <h2>
        My skills & 
        <br />
        <span>technologies.</span>
      </h2>

      <p className="section-description">
        Technologies and tools I use to transform ideas
        into responsive and functional digital products.
      </p>

      <div className="skill-category-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-category"
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="skill-category-icon">
              {group.icon}
            </div>

            <h3>{group.title}</h3>

            <p>{group.description}</p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
