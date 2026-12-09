
"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Layers3, Sparkles } from "lucide-react";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(mouseY, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(mouseX, { stiffness: 120, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x * 18);
    mouseY.set(y * -18);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="hero-section hero-3d-section"
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-grid-bg"></div>
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-inner">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="hero-status">
            <span className="status-dot"></span>
            AVAILABLE FOR NEW OPPORTUNITIES
          </div>

          <p className="hero-small-text">HELLO, I'M A FRONTEND DEVELOPER</p>

          <h1>
            Turning ideas into
            <span className="gradient-text"> digital experiences.</span>
          </h1>

          <p className="hero-description">
            I build modern, responsive and interactive websites using
            frontend technologies. Focused on clean design, smooth
            interactions and meaningful user experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#about" className="btn-outline">
              Discover More
            </a>
          </div>

          <div className="hero-bottom-info">
            <span><Code2 size={17} /> Frontend Development</span>
            <span><Layers3 size={17} /> 3 Years Experience</span>
          </div>
        </motion.div>

        <div className="hero-visual">
          <motion.div
            className="floating-ring ring-one"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="floating-ring ring-two"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          />

          <motion.div
            className="hero-3d-card"
            style={{
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="hero-card-top">
              <span className="window-dots">
                <i></i><i></i><i></i>
              </span>
              <span>creative.dev</span>
            </div>

            <div className="hero-card-body">
              <div className="code-symbol">
                <Code2 size={42} />
              </div>

              <p className="code-label">MY CREATIVE SPACE</p>
              <h2>Design. Build. Create.</h2>
              <p>Turning creative concepts into functional web experiences.</p>

              <div className="code-lines">
                <span className="line line-long"></span>
                <span className="line line-medium"></span>
                <span className="line line-short"></span>
                <span className="line line-long"></span>
              </div>

              <div className="hero-card-footer">
                <span><Sparkles size={15} /> Always learning</span>
                <span>01 / 03</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="floating-cube"
            animate={{ rotateX: 360, rotateY: 360, y: [0, -12, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          >
            <span></span>
          </motion.div>

          <motion.div
            className="floating-star"
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            ✳
          </motion.div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={17} />
      </a>
    </section>
  );
}
