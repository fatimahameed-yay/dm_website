"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Marquee from "./Marquee";

const ThreeScene = dynamic(() => import("./ThreeScene"), { ssr: false });

const techStack = [
  "React", "Next.js", "TypeScript", "Python", "AWS", "TensorFlow",
  "Node.js", "MongoDB", "Three.js", "FastAPI", "Docker", "NLP",
  "RAG", "LLMs", "PostgreSQL", "Tailwind CSS",
];

const staggerChild = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <ThreeScene />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_#050508_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-background/50 to-transparent pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16 text-center">
        {/* Status badge */}
        <motion.div
          custom={0}
          variants={staggerChild}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
          </span>
          <span className="text-xs font-medium text-muted">
            Available for Freelance &amp; Contract Work
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={staggerChild}
          initial="hidden"
          animate="show"
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-[-0.03em] mb-6"
        >
          I Build Digital
          <br />
          <span className="gradient-text">Experiences</span> That
          <br />
          <span className="gradient-text-alt">Convert.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          variants={staggerChild}
          initial="hidden"
          animate="show"
          className="text-muted text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Full-stack engineer & AI specialist turning bold ideas
          into intelligent, high-performing digital products.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={staggerChild}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
        >
          <a
            href="#services"
            className="group relative px-8 py-4 rounded-full bg-primary text-background font-bold text-sm overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all duration-500"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore My Services
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          <a
            href="#projects"
            className="group px-8 py-4 rounded-full border border-foreground/15 text-foreground text-sm font-semibold hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              View Projects
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </motion.div>


      </div>

      {/* Tech stack marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="relative z-10 pb-8"
      >
        <Marquee items={techStack} speed={40} />
      </motion.div>
    </section>
  );
}
