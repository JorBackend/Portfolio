"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EXPERIENCE, EDUCATION, LEADERSHIP } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 max-w-5xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Experience & Background</h2>
        <p className="text-slate-400">My professional work, startups, and academic path.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Work Experience Timeline */}
        <div className="md:col-span-2 space-y-8">
          <h3 className="text-xl font-semibold text-slate-200 flex items-center gap-2 mb-6">
            <Briefcase size={20} className="text-blue-400" />
            <span>Work & Leadership</span>
          </h3>

          <div className="relative border-l border-slate-800 ml-3 pl-6 space-y-10">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Node dot */}
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-blue-500 border-4 border-slate-950" />

                <div className="glass-panel p-6 rounded-2xl glass-panel-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg font-bold text-white">{item.role}</h4>
                    <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                      {item.period}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-slate-300 mb-1">{item.company}</div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mb-4">
                    <MapPin size={12} />
                    <span>{item.location}</span>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {item.description.map((desc, i) => (
                      <li key={i} className="text-sm text-slate-400 leading-relaxed flex items-start gap-2">
                        <span className="text-blue-400 font-bold">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
                    {item.tech.map((t, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar: Education & Leadership */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-slate-200 flex items-center gap-2 mb-6">
              <GraduationCap size={20} className="text-indigo-400" />
              <span>Education</span>
            </h3>

            <div className="space-y-4">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="glass-panel p-5 rounded-2xl border border-white/5">
                  <h4 className="font-bold text-white text-sm">{edu.institution}</h4>
                  <p className="text-xs text-slate-300 mt-1">{edu.degree}</p>
                  {edu.gpa && <p className="text-xs text-blue-400 font-medium mt-1">GPA: {edu.gpa}</p>}
                  <p className="text-xs text-slate-500 mt-2">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Campus Leadership</h3>
            <div className="space-y-3">
              {LEADERSHIP.map((lead, idx) => (
                <div key={idx} className="glass-panel p-4 rounded-xl">
                  <div className="text-sm font-semibold text-white">{lead.role}</div>
                  <div className="text-xs text-slate-400">{lead.organization}</div>
                  <div className="text-xs text-slate-500 mt-1">{lead.period}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}