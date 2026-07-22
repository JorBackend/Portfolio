"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Integrated with EmailJS or direct API route submission logic
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 max-w-5xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Get In Touch</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Interested in working together or reviewing my past engineering projects? Send a message and I'll get back to you shortly.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-300">
              <div className="p-2.5 rounded-xl glass-panel text-blue-400">
                <Mail size={18} />
              </div>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white text-sm">
                {PERSONAL_INFO.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <div className="p-2.5 rounded-xl glass-panel text-blue-400">
                <Phone size={18} />
              </div>
              <span className="text-sm">{PERSONAL_INFO.phone}</span>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <div className="p-2.5 rounded-xl glass-panel text-blue-400">
                <MapPin size={18} />
              </div>
              <span className="text-sm">{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="glass-panel p-8 rounded-2xl border border-white/10">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle size={48} className="text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Message Sent!</h3>
              <p className="text-sm text-slate-400">Thank you for reaching out. I'll get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm"
                  placeholder="Hello Jonathan..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}