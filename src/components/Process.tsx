"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Deep-dive into your business goals, audience, and technical requirements.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    color: "text-primary",
    bg: "bg-primary/10",
    borderColor: "border-primary/30",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Architecture design, tech stack selection, and a clear roadmap.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: "text-secondary",
    bg: "bg-secondary/10",
    borderColor: "border-secondary/30",
  },
  {
    num: "03",
    title: "Build",
    desc: "Clean code, modern frameworks, and iterative development with regular check-ins.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    color: "text-accent",
    bg: "bg-accent/10",
    borderColor: "border-accent/30",
  },
  {
    num: "04",
    title: "Launch & Grow",
    desc: "Deployment, optimisation, and ongoing support. Your success is my success.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: "text-accent-warm",
    bg: "bg-accent-warm/10",
    borderColor: "border-accent-warm/30",
  },
];

export default function Process() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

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
            How I Work
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] mb-5">
            My <span className="gradient-text">Process</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            A transparent workflow that keeps projects on track.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connector line (desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-primary/20 via-accent/20 to-accent-warm/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                <div className={`p-7 rounded-2xl glass-card border ${step.borderColor} relative overflow-hidden h-full`}>
                  {/* Background accent */}
                  <div className={`absolute -top-10 -right-10 w-24 h-24 ${step.bg} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Step number */}
                  <div className="flex items-center justify-between mb-5 relative z-10">
                    <div className={`w-12 h-12 rounded-xl ${step.bg} ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      {step.icon}
                    </div>
                    <span className={`text-4xl font-black ${step.color} opacity-15`}>
                      {step.num}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold mb-2 relative z-10">{step.title}</h4>
                  <p className="text-sm text-muted leading-relaxed relative z-10">{step.desc}</p>
                </div>

                {/* Arrow between cards (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-6 h-6 rounded-full bg-surface-light border border-foreground/10 flex items-center justify-center">
                      <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
