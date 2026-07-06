"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

function getSectionId(href: string) {
  return href.replace("#", "");
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(getSectionId(navLinks[0].href));

  useEffect(() => {
    const sectionIds = navLinks.map((link) => getSectionId(link.href));

    const updateActiveSection = () => {
      const scrollLine = window.scrollY + window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollLine) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const linkClass = (href: string) => {
    const isActive = activeId === getSectionId(href);
    return `rounded-full px-4 py-2 transition-all duration-300 ease-out ${
      isActive
        ? "text-white bg-white/10 shadow-[0_0_20px_rgba(139,147,248,0.15)]"
        : "text-white/70 hover:text-white hover:bg-white/[0.06]"
    }`;
  };

  const mobileLinkClass = (href: string) => {
    const isActive = activeId === getSectionId(href);
    return `block rounded-lg px-3 py-2.5 transition-all duration-300 ease-out ${
      isActive
        ? "text-white bg-white/10"
        : "text-white/70 hover:text-white hover:bg-white/[0.06]"
    }`;
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-5">
      <div className="relative">
        <nav className="flex items-center rounded-full border border-white/10 bg-base-950/70 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <ul className="hidden md:flex items-center gap-1 px-2 py-1.5 text-sm text-white/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-1 pr-2 pl-1">
            <div className="h-4 w-px bg-white/15 mx-1" aria-hidden="true" />
            <a
              href={profile.github}
              aria-label="GitHub"
              className="rounded-full p-2.5 text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              aria-label="LinkedIn"
              className="rounded-full p-2.5 text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-full p-2.5 text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>

          <button
            className="md:hidden flex items-center justify-center p-3 text-white/80"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {open && (
          <div className="absolute top-[calc(100%+0.5rem)] left-1/2 -translate-x-1/2 w-[min(100vw-2rem,20rem)] md:hidden rounded-2xl border border-white/10 bg-base-950/95 backdrop-blur-md px-5 pb-6 pt-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
            <ul className="flex flex-col gap-1 text-sm text-white/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={mobileLinkClass(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
              <a
                href={profile.github}
                aria-label="GitHub"
                className="rounded-full p-2.5 text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href={profile.linkedin}
                aria-label="LinkedIn"
                className="rounded-full p-2.5 text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="rounded-full p-2.5 text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
            <a
              href="/resume.pdf"
              download
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent-500 text-white text-xs font-medium px-4 py-2.5"
            >
              <Download size={13} />
              Download Resume
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
