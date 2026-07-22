"use client";

import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function Projects() {
  return (
    <section id="projects" className="py-24 max-w-5xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Featured Projects</h2>
        <p className="text-slate-400">Applications, Cloud systems, and Mobile implementations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Folder size={22} />
                </div>
                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <FaGithub size={18} />
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">{project.description}</p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
              {project.tags.map((tag, tagIdx) => (
                <span
                  key={tagIdx}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900 text-blue-300 border border-slate-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}