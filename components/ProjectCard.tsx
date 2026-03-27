"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/data/projects";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

export const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={cardVariants}
      className={`
        group relative flex flex-col bg-dark-card rounded-xl overflow-hidden
        border transition-all duration-300
        ${
          project.featured
            ? "border-accent/30 hover:border-accent/60 hover:shadow-[0_0_30px_rgba(168,255,87,0.08)]"
            : "border-dark-border hover:border-accent/20 hover:shadow-[0_0_20px_rgba(168,255,87,0.05)]"
        }
      `}
    >
      {/* ── Featured badge ── */}
      {project.featured && (
        <span className="absolute top-3 right-3 z-10 font-mono text-[10px] text-dark bg-accent px-2 py-0.5 rounded uppercase tracking-wider">
          destaque
        </span>
      )}

      {/* ── Clickable thumbnail → opens GitHub ── */}
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-video w-full overflow-hidden bg-dark-border block"
        aria-label={`Ver ${project.title} no GitHub`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay with GitHub hint on hover */}
        <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <GithubIcon />
          <span className="font-mono text-white text-sm font-semibold">Ver no GitHub</span>
        </div>
      </a>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 p-5 gap-3">

        {/* Title — also links to GitHub */}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-syne font-bold text-lg text-white leading-snug hover:text-accent transition-colors duration-300 w-fit"
        >
          {project.title}
        </a>

        {/* Description */}
        <p className="font-dm text-sm text-[#777] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Stack badges */}
        <div className="flex flex-wrap gap-1.5 mt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-accent/70 border border-accent/15 bg-accent/5 rounded px-2 py-0.5"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-dark-border" />

        {/* Actions */}
        <div className="flex gap-2">
          {/* GitHub — primary green CTA */}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-accent text-dark font-mono text-xs font-bold hover:bg-[#b5f553] hover:shadow-[0_0_18px_rgba(168,255,87,0.3)] transition-all duration-200"
          >
            <GithubIcon />
            GitHub
          </a>

          {/* Releases — secondary, shown only when available */}
          {project.releasesUrl && (
            <a
              href={project.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-dark-border text-[#888] font-mono text-xs hover:border-accent/40 hover:text-accent transition-all duration-200"
            >
              <TagIcon />
              Releases
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
