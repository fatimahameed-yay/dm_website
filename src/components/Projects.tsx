"use client";

import { motion } from "framer-motion";

const projects = [
  {
    num: "01",
    title: "Research Paper Recommendation System",
    tags: ["SBERT", "NLP", "RAG", "Clustering", "Python"],
    objective:
      "An intelligent research assistant that recommends relevant arXiv papers, answers queries, and surfaces emerging themes.",
    strategy:
      "SBERT for semantic matching, RAG for domain Q&A, clustering + topic modeling for trend detection.",
    impact: "Cut literature review time from hours to seconds with 94% relevance accuracy.",
    gradient: "from-primary via-secondary to-primary",
    metrics: [
      { label: "Papers Indexed", value: "50K+" },
      { label: "Search Speed", value: "<1s" },
      { label: "Accuracy", value: "94%" },
    ],
  },
  {
    num: "02",
    title: "Autonomous Car Racing Controller",
    tags: ["Machine Learning", "TORCS Simulator", "Python", "AI"],
    objective:
      "An ML-powered autonomous controller that navigates complex race tracks using only sensor data.",
    strategy:
      "Trained models on real-time TORCS simulator data with feature-engineered distance + speed metrics and reinforcement-based optimization.",
    impact: "Fully autonomous navigation through complex tracks — 100% completion rate at 16ms reaction time.",
    gradient: "from-secondary via-accent to-secondary",
    metrics: [
      { label: "Track Completion", value: "100%" },
      { label: "Sensor Inputs", value: "19" },
      { label: "Reaction Time", value: "16ms" },
    ],
  },
  {
    num: "03",
    title: "Collaborative Learning Platform",
    tags: ["Java", "JavaFX", "MySQL", "Full-Stack", "Real-time"],
    objective:
      "A real-time platform for students and educators to collaborate with course management and shared resources.",
    strategy:
      "Multi-tier architecture with JavaFX for rich UI and MySQL for persistence. Live discussions, shared repos, and intuitive navigation.",
    impact: "Fully functional LMS with 12+ features across 15 screens — built end-to-end.",
    gradient: "from-accent via-accent-warm to-accent",
    metrics: [
      { label: "Features", value: "12+" },
      { label: "Tables", value: "8" },
      { label: "Screens", value: "15+" },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass-card text-xs font-mono text-primary tracking-widest uppercase mb-4">
            Projects
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] mb-5">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Real solutions with real impact — from problem to deployed product.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-12">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div className="rounded-3xl glass-card overflow-hidden">
                {/* Top gradient bar */}
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-8 md:p-12">
                  {/* Header row */}
                  <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                    <span className={`text-6xl md:text-8xl font-black bg-gradient-to-br ${project.gradient} bg-clip-text text-transparent opacity-15 leading-none`}>
                      {project.num}
                    </span>
                    <div className="flex-1">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-[10px] rounded-full bg-primary/8 text-primary/80 font-mono border border-primary/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Three-column content */}
                  <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <p className="text-sm font-bold text-foreground uppercase tracking-wider">
                          Objective
                        </p>
                      </div>
                      <p className="text-muted text-sm leading-relaxed">
                        {project.objective}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                        <p className="text-sm font-bold text-foreground uppercase tracking-wider">
                          Strategy
                        </p>
                      </div>
                      <p className="text-muted text-sm leading-relaxed">
                        {project.strategy}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <p className="text-sm font-bold text-foreground uppercase tracking-wider">
                          Impact
                        </p>
                      </div>
                      <p className="text-muted text-sm leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-foreground/5">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-center gap-3 px-5 py-3 rounded-xl bg-background/50"
                      >
                        <span className="text-xl font-bold text-primary">{metric.value}</span>
                        <span className="text-xs text-muted">{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
