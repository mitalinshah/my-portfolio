
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="header">
      <a href="#home" className="logo">
        M<span>.</span>S
      </a>

      <nav className={menuOpen ? "nav active" : "nav"}>
        {links.map(([name, link]) => (
          <a
            href={link}
            key={name}
            onClick={() => setMenuOpen(false)}
          >
            {name}
          </a>
        ))}

        <a
          href="/resume.pdf"
          target="_blank"
          className="nav-resume"
          rel="noreferrer"
        >
          My Resume ↗
        </a>
      </nav>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
