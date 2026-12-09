
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "GlowBerry",
    type: "E-Commerce Application",
    description:
      "A modern beauty and cosmetics ecommerce application designed to provide a smooth online shopping experience.",
    features: [
      "Product listing and product details",
      "Shopping cart management",
      "User login and registration",
      "Checkout and order flow",
      "Dynamic product integration",
    ],
    tech: ["React", "Express", "MongoDB", "Zustand"],
    image: "/images/project-1.jpg",
    link: "#",
    github: "#",
  },
  {
    number: "02",
    name: "CarHub",
    type: "Automotive Web Application",
    description:
      "A modern automotive platform designed to display vehicle information through a clean and responsive interface.",
    features: [
      "Dynamic vehicle listings",
      "Car details and specifications",
      "Brand and model information",
      "Database-driven content",
      "Responsive user interface",
    ],
    tech: ["Next.js", "React", "MongoDB", "JavaScript"],
    image: "/images/project-2.jpg",
    link: "#",
    github: "#",
  },
  {
    number: "03",
    name: "AI Website Builder",
    type: "AI-Powered Application",
    description:
      "An AI-powered content generation application that helps users create website content based on their selected topics and preferences.",
    features: [
      "Topic-based content generation",
      "Page type selection",
      "Writing tone selection",
      "API integration",
      "Dynamic result display",
    ],
    tech: ["Next.js", "React", "JavaScript", "AI API"],
    image: "/images/project-3.jpg",
    link: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-label">03 / SELECTED PROJECTS</div>

      <div className="projects-heading">
        <h2>
          Work that speaks
          <br />
          <span>for itself.</span>
        </h2>

        <p>
          A collection of development projects focused
          on functionality, responsive layouts and
          engaging user experiences.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
          >
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.name} project screenshot`}
              />

              <span className="project-index">
                {project.number}
              </span>
            </div>

            <div className="project-info">
              <span className="project-type">
                {project.type}
              </span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <h4 className="project-feature-title">
                KEY FEATURES
              </h4>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="project-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Preview <ExternalLink size={16} />
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source Code <Code2 size={16} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
