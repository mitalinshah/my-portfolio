
"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";

const responsibilities = [
  "Developing responsive and user-friendly web pages using HTML, CSS, Bootstrap and JavaScript.",
  "Building interactive UI components using React.js and modern frontend practices.",
  "Working with Next.js to develop structured and dynamic web applications.",
  "Integrating REST APIs and handling dynamic website content.",
  "Customizing and maintaining WordPress websites and themes.",
  "Implementing pixel-conscious layouts based on design references.",
  "Identifying and resolving frontend issues across different browsers and devices.",
  "Collaborating on website improvements and maintaining existing projects.",
];

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-label">04 / PROFESSIONAL JOURNEY</div>

      <h2>
        Experience that
        <br />
        <span>builds expertise.</span>
      </h2>

      <p className="section-description">
        My professional journey in frontend development
        and creating modern web experiences.
      </p>

      <motion.div
        className="experience-card"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <div className="experience-icon">
          <BriefcaseBusiness />
        </div>

        <div className="experience-content">
          <span className="experience-duration">
            3+ YEARS OF EXPERIENCE
          </span>

          <h3>Frontend Developer</h3>

          <p className="company-name">
            Professional Web Development
          </p>

          <p>
            Working on frontend development with a focus
            on responsive website layouts, interactive
            interfaces, dynamic content and modern web
            technologies.
          </p>

          <h4 className="responsibility-heading">
            Responsibilities & Contributions
          </h4>

          <ul className="responsibility-list">
            {responsibilities.map((item, index) => (
              <li key={index}>
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="experience-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>Bootstrap</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Next.js</span>
            <span>WordPress</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
