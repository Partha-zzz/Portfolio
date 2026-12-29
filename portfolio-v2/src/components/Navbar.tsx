"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import BrutalButton from "./BrutalButton";
import { OPEN_PALETTE } from "./CommandPalette";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { name: "SUMMARY", href: "/" },
  { name: "WORK", href: "/work" },
  { name: "ABOUT", href: "/about" },
  { name: "LAB", href: "/lab" },
  { name: "CERTIFICATIONS", href: "/certifications" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  const isActive = (href: string) =>
    pathname === href || (href === "/work" && pathname.startsWith("/projects")) || (href === "/lab" && pathname.startsWith("/lab/"));

  return (
    <header className="sticky top-3 md:top-4 z-50 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <nav aria-label="Main" className="relative bg-paper border-3 border-line rounded-xl brutal-shadow-md overflow-hidden">
        <div className="px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          <Link href="/" aria-label="Partha, home" className="group flex items-center font-black text-xl sm:text-2xl text-fg">
            <span className="bg-sun text-ink px-2 py-0.5 border-2 border-line rounded shadow-[2px_2px_0_var(--shadow)] transition-all duration-200 group-hover:bg-[#635BFF] group-hover:text-white group-hover:-rotate-12">P</span>
            <span className="font-extrabold tracking-widest ml-1">ARTHA</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1 font-extrabold text-sm tracking-wide">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.name} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 480, damping: 34 }}
                      className="absolute inset-0 bg-sun border-2 border-line rounded-md shadow-[2px_2px_0_var(--shadow)]"
                    />
                  )}
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block px-3 py-1.5 rounded-md border-2 border-transparent transition-colors ${active ? "text-ink" : "text-fg hover:border-line"}`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE))}
              aria-label="Search the portfolio (Ctrl+K)"
              className="p-2 xl:px-3 border-2 border-line bg-subtle text-fg rounded-lg brutal-shadow-sm hover:bg-[#FFD600] hover:text-ink transition-colors flex items-center gap-2"
            >
              <Search className="w-5 h-5 stroke-[2.5]" />
              <kbd className="hidden xl:inline font-mono text-xs font-bold">CTRL K</kbd>
            </button>
            <ThemeToggle />
            <div className="hidden md:block">
              <BrutalButton href="/resume.pdf" variant="yellow" size="sm" external icon>
                RESUME
              </BrutalButton>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden p-2 border-2 border-line bg-sun text-ink rounded-lg brutal-shadow-sm"
            >
              {menuOpen ? <X className="w-5 h-5 stroke-[3]" /> : <Menu className="w-5 h-5 stroke-[3]" />}
            </button>
          </div>
        </div>

        {/* How far down the page you are */}
        <motion.div aria-hidden="true" className="h-[5px] bg-[#635BFF] origin-left" style={{ scaleX: scrollYProgress }} />
      </nav>

      {menuOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="absolute inset-x-4 sm:inset-x-6 lg:hidden mt-3 bg-paper border-3 border-line rounded-xl brutal-shadow-lg overflow-hidden"
        >
          <ul className="divide-y-3 divide-line">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-center justify-between px-5 py-3.5 font-black text-2xl tracking-tight ${isActive(link.href) ? "bg-sun text-ink" : "text-fg active:bg-[#635BFF] active:text-white"}`}
                >
                  {link.name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
            <li className="md:hidden">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-5 py-3.5 font-black text-2xl tracking-tight bg-grape text-white">
                RESUME <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  );
}
