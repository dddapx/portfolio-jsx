"use client";

import { motion } from "framer-motion";
import Image from "next/image";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">

      {/* Decorative top accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent origin-left"
      />

      {/* Subtle background glow left side */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(circle at 20% 50%, rgba(168,255,87,0.07) 0%, transparent 55%)",
        }}
      />

      {/* ── Profile Card ── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-row items-center gap-8 sm:gap-12"
        >

          {/* ── Avatar ── */}
          <div className="relative shrink-0 group">
            <div className="absolute inset-0 rounded-full bg-accent/20 blur-2xl scale-110 group-hover:bg-accent/30 transition-all duration-500" />
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-dark-border ring-2 ring-accent/30 shadow-[0_0_36px_rgba(168,255,87,0.15)] group-hover:ring-accent/60 group-hover:scale-105 transition-all duration-500">
              <Image
                src="https://media.licdn.com/dms/image/v2/D4D03AQHZP4KWZG40wA/profile-displayphoto-scale_400_400/B4DZt04GFFIkAg-/0/1767192427031?e=1776297600&v=beta&t=MdbKhTCJ3xBhSp6fpJMJ6utBiLqczh1VSXR-QVVbu6k"
                alt="Davi Barros"
                fill
                className="object-cover"
                priority
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://placehold.co/400x400/0f0f0f/a8ff57?text=DB";
                }}
              />
            </div>
          </div>

          {/* ── Name + Buttons ── */}
          <div className="flex flex-col items-start gap-3">
            <div>
              <p className="font-mono text-accent text-xs tracking-widest uppercase mb-1">
                olá, meu nome é
              </p>
              <h1 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
                Davi <span className="text-accent glow-text">Barros</span>
              </h1>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <a
                href="https://github.com/dddapx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dark-border bg-dark-card/80 text-[#ccc] hover:text-white hover:border-accent/40 hover:bg-accent/10 transition-all duration-300 font-mono text-sm"
              >
                <GithubIcon /> GitHub
              </a>

              <a
                href="https://linkedin.com/in/davi-barros-mack"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dark-border bg-dark-card/80 text-[#ccc] hover:text-white hover:border-accent/40 hover:bg-accent/10 transition-all duration-300 font-mono text-sm"
              >
                <LinkedinIcon /> LinkedIn
              </a>

              <a
                href="#projects"
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-dark font-mono text-sm font-bold shadow-[0_0_18px_rgba(168,255,87,0.25)] hover:bg-[#b5f553] hover:shadow-[0_0_28px_rgba(168,255,87,0.4)] transition-all duration-300 hover:-translate-y-0.5"
              >
                Ver projetos
                <svg
                  className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Subtle divider line before projects */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-dark-border to-transparent" />
    </section>
  );
}
