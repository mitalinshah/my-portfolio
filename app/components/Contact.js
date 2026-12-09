
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  ArrowUpRight,
  Download,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-label">05 / LET'S CONNECT</div>

      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="contact-small">
          HAVE A PROJECT OR OPPORTUNITY?
        </p>

        <h2>
          Let's create
          <br />
          <span>something amazing.</span>
        </h2>

        <p>
          Interested in my work? Explore my projects
          or connect with me professionally.
        </p>

        <div className="contact-buttons">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Preview Resume <ArrowUpRight size={18} />
          </a>

          <a
            href="/resume.pdf"
            download="My-Resume.pdf"
            className="btn-outline"
          >
            Download Resume <Download size={18} />
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <span>in</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
