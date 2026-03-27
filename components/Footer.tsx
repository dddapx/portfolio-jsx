"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative px-6 py-10 mt-8"
    >
      {/* Top border */}
      <div className="max-w-6xl mx-auto border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[#444] text-xs">
          © {year} <span className="text-accent">Davi Barros</span> — feito com
          Next.js &amp; Tailwind
        </p>
        <p className="font-mono text-[#333] text-xs">
          Deployed on{" "}
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#555] hover:text-accent transition-colors"
          >
            Vercel ▲
          </a>
        </p>
      </div>
    </motion.footer>
  );
}
