"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, Mail, Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 glass-panel border-b" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
          <div className="p-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400">
            <Code2 size={20} />
          </div>
          <span>Jonathan<span className="text-blue-400">.dev</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Social Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="/resume.pdf"
            download
            className="px-4 py-2 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all"
          >
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-panel border-b mt-3 px-6 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-white text-base font-medium"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-2 border-t border-slate-800">
            <a href={PERSONAL_INFO.github} target="_blank" className="text-slate-400 hover:text-white">
              <FaGithub size={20} />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" className="text-slate-400 hover:text-white">
              <FaLinkedin size={20} />
            </a>
            <a
              href="/resume.pdf"
              download
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-600 text-white"
            >
              Resume
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}