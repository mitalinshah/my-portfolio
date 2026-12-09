
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Sparkles,
  MonitorSmartphone,
  Gauge,
  Lightbulb,
} from "lucide-react";

const highlights = [
  {
    icon: <Code2 />,
    title: "Frontend Development",
    description:
      "Developing modern web interfaces using HTML, CSS, JavaScript, React and Next.js with a focus on clean and structured code.",
  },
  {
    icon: <MonitorSmartphone />,
    title: "Responsive Design",
    description:
      "Creating responsive websites that provide a consistent experience across desktops, tablets and mobile devices.",
  },
  {
    icon: <Layers />,
    title: "Dynamic Websites",
    description:
      "Working with APIs, dynamic content, reusable UI elements and interactive website functionality.",
  },
  {
    icon: <Gauge />,
    title: "Performance & Quality",
    description:
      "Building user-friendly interfaces with attention to website performance, accessibility and maintainability.",
  },
  {
    icon: <Lightbulb />,
    title: "Creative Thinking",
    description:
      "Turning design concepts into functional interfaces while maintaining visual consistency and usability.",
  },
  {
    icon: <Sparkles />,
    title: "Continuous Learning",
    description:
      "Exploring modern frontend technologies and improving development skills through practical projects.",
  },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-label">01 / ABOUT ME</div>

      <div className="about-grid">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="about-small">
            A LITTLE INTRODUCTION
          </span>

          <h2>
            Designing the web,
            <br />
            <span>one experience</span>
            <br />
            at a time.
          </h2>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p>
            Hello! I am a Frontend Developer with 3 years
            of professional experience in building modern,
            responsive and user-friendly websites.
          </p>

          <p>
            My development journey started with HTML,
            CSS and Bootstrap. Over time, I expanded
            my skills into JavaScript, React.js and
            Next.js to create more dynamic and interactive
            web experiences.
          </p>

          <p>
            I enjoy converting creative designs into
            functional websites, developing reusable
            interfaces and working with APIs to bring
            websites to life.
          </p>

          <p>
            I believe a great website is not only about
            its appearance. It should also be responsive,
            accessible, easy to use and maintain.
          </p>

          <p>
            I am always interested in learning new
            technologies, exploring creative ideas and
            improving my development approach.
          </p>

          <div className="about-stats">
            <div>
              <h3>03<span>+</span></h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>12<span>+</span></h3>
              <p>Technologies & Tools</p>
            </div>

            <div>
              <h3>100<span>%</span></h3>
              <p>Learning Mindset</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="about-cards">
        {highlights.map((item, index) => (
          <motion.div
            className="info-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
