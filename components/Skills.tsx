"use client";

import { SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 max-w-5xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Technical Skills</h2>
        <p className="text-slate-400">Core technologies and development tools I work with.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILLS.map((group, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl">
            <h3 className="text-base font-semibold text-slate-200 mb-4">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 rounded-lg text-sm bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-blue-500/40 hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}