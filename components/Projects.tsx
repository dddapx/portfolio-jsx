"use client";

import { motion } from "framer-motion";
import projects from "@/data/projects";
import ProjectCard, { cardVariants } from "@/components/ProjectCard";

/* ─── Container variant (stagger children) ───────────── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24">

      {/* ── Section label ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-6xl mx-auto mb-12"
      >
        <p className="font-mono text-accent text-sm tracking-widest uppercase mb-2">
          // trabalhos
        </p>
        <h2 className="font-syne font-extrabold text-4xl sm:text-5xl text-white">
          Meus Projetos
        </h2>
        <p className="font-dm text-[#666] mt-3 max-w-xl text-sm leading-relaxed">
          Uma seleção de projetos pessoais e acadêmicos — clique em{" "}
          <span className="text-accent">Ver Projeto</span> para acessar a demo
          ao vivo ou <span className="text-accent">GitHub</span> para o código.
        </p>
      </motion.div>

      {/* ── Grid ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={cardVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
