"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Download, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Gradient Blurs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-medium text-blue-300 border border-blue-500/20 mb-6">
            <Sparkles size={14} className="text-blue-400" />
            <span>Co-Founder @ PoliTech LLC & UE CS Student</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Building Production-Ready <br className="hidden md:inline" />
            <span className="gradient-accent-text">Web, Cloud & Mobile Apps</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            I'm <span className="text-slate-200 font-semibold">{PERSONAL_INFO.name}</span>, a Software Engineer specializing in full-stack Azure applications, AI tools, and mobile solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2"
            >
              <span>View Projects</span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href="/resume.pdf"
              download
              className="w-full sm:w-auto px-7 py-3 rounded-full glass-panel text-slate-200 hover:text-white border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-500 text-xs gap-2"
        >
          <span>Scroll to explore</span>
          <ChevronDown size={16} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}