"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow, Brand, sections } from "./Brand";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={scrolled || menuOpen ? "site-nav solid" : "site-nav"}
      aria-label="Main"
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setMenuOpen(false);
      }}
    >
      <div className="wrap nav-inner">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="site-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <div id="site-links" className={menuOpen ? "site-links open" : "site-links"}>
          {sections.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
          ))}
        </div>
        <a className="button dark" href="#contact">Let’s talk <Arrow /></a>
      </div>
    </nav>
  );
}
