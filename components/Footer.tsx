import { PERSONAL_INFO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <a href={PERSONAL_INFO.github} target="_blank" className="hover:text-slate-300">
            GitHub
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" className="hover:text-slate-300">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}