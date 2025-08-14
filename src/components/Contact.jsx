import React from "react";
import { Section } from "./Section";
import { ArrowRight, Github, Linkedin, Mail, Phone, Send } from "lucide-react";

// ---- Contact ----
export const Contact = () => (
  <Section id="contact" title="Contact" icon={Send}>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="glass rounded-[var(--radius)] p-6 flex flex-col items-center text-center">
        <p className="text-white/80">
          Open to opportunities and collaborations. Feel free to reach out!
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=amaresoham@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-black font-medium hover:opacity-90 transition"
            style={{ boxShadow: "var(--shadow)" }}
          >
            <Mail size={16} /> Email
          </a>
          <a
            href="tel:+917045054597"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30 transition"
          >
            <Phone size={16} /> Call
          </a>
          <a
            href="https://www.linkedin.com/in/soham-amare-6abb31250/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30 transition"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href="https://github.com/SohamAmare"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-white/90 hover:text-white hover:border-white/30 transition"
          >
            <Github size={16} /> GitHub
          </a>
        </div>
      </div>

      <div className="glass rounded-[var(--radius)] p-6">
        <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
          <div>
            <label className="block text-sm text-white/70 mb-1">
              Your Name
            </label>
            <input
              className="w-full bg-transparent border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-1">Email</label>
            <input
              type="email"
              className="w-full bg-transparent border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-1">Message</label>
            <textarea
              rows={4}
              className="w-full bg-transparent border border-white/15 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              placeholder="Let's build something great..."
            />
          </div>
          <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-2)] text-black font-semibold hover:opacity-90 transition">
            Send <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  </Section>
);
