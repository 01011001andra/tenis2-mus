"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Courts", href: "#courts" },
  { label: "Programs", href: "#programs" },
  { label: "Coaches", href: "#coaches" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 rounded-2xl ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border border-gray-100"
          : "bg-white/20 backdrop-blur-sm"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Tennis Ball SVG Logo */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="#FBBF24"
                  stroke="#D97706"
                  strokeWidth="1.5"
                />
                <path
                  d="M8 12C14 18 14 22 8 28"
                  stroke="#D97706"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M32 12C26 18 26 22 32 28"
                  stroke="#D97706"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span
                className={`font-heading text-xl font-800 tracking-tight uppercase leading-none transition-colors duration-200 ${
                  scrolled ? "text-gray-900" : "text-white"
                }`}
              >
                ACE
              </span>
              <span
                className={`font-heading text-[10px] font-600 tracking-[0.25em] uppercase leading-none transition-colors duration-200 ${
                  scrolled ? "text-red-600" : "text-yellow-400"
                }`}
              >
                Tennis Club
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-body font-500 tracking-wide uppercase transition-colors duration-200 rounded-lg cursor-pointer hover:bg-red-50 ${
                  scrolled
                    ? "text-gray-700 hover:text-red-600"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-6 py-2.5 bg-red-600 text-white text-sm font-heading font-600 uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 hover:bg-red-700 hover:shadow-lg"
            >
              Join Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg cursor-pointer transition-colors duration-200 ${
              scrolled
                ? "text-gray-900 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden pb-6 pt-2 animate-slide-down">
            <div className="flex flex-col gap-1 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-gray-700 text-sm font-body font-500 uppercase tracking-wide rounded-lg cursor-pointer transition-colors duration-200 hover:bg-red-50 hover:text-red-600"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-6 py-3 bg-red-600 text-white text-sm font-heading font-600 uppercase tracking-wide rounded-xl text-center cursor-pointer transition-all duration-200 hover:bg-red-700"
              >
                Join Now
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
