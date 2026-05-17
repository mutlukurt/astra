"use client";

import { Menu, Sparkles, X } from "lucide-react";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Talent", href: "#talent" },
  { label: "Join", href: "#join" },
];

export function SiteNav() {
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hashId = window.location.hash.slice(1);
    const hasMatchingHash = navItems.some((item) => item.href === `#${hashId}`);

    if (hasMatchingHash) {
      setActive(hashId);
    }
  }, []);

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();

    const section = document.getElementById(id);
    if (!section) {
      return;
    }

    setActive(id);
    setIsOpen(false);

    const headerOffset = window.innerWidth < 640 ? 76 : 96;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;

    window.history.pushState(null, "", `#${id}`);
    window.scrollTo({
      top: Math.max(sectionTop - headerOffset, 0),
      behavior: "smooth",
    });
  }

  return (
    <header className="site-header">
      <nav aria-label="Primary navigation" className="desktop-nav">
        {navItems.map((item) => {
          const id = item.href.slice(1);
          return (
            <a
              aria-current={active === id ? "page" : undefined}
              className={`nav-pill ${active === id ? "is-active" : ""}`}
              data-active={active === id}
              href={item.href}
              key={item.href}
              onClick={(event) => handleNavClick(event, id)}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <a
        href="#join"
        className="member-link"
        onClick={(event) => handleNavClick(event, "join")}
      >
        Become A Talent
        <span className="member-icon">
          <Sparkles className="size-4" />
        </span>
      </a>

      <button
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="mobile-menu-button"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <div className="mobile-menu" data-open={isOpen} id="mobile-menu">
        {navItems.map((item) => {
          const id = item.href.slice(1);
          return (
            <a
              aria-current={active === id ? "page" : undefined}
              className={`mobile-nav-link ${active === id ? "is-active" : ""}`}
              data-active={active === id}
              href={item.href}
              key={item.href}
              onClick={(event) => handleNavClick(event, id)}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </header>
  );
}
