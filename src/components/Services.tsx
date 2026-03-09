"use client";

import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Full-Stack Web Development",
    subtitle: "Pixel-Perfect. Lightning-Fast. SEO-Ready.",
    description:
      "Modern web applications built with React, Next.js, and Node.js — optimised for performance, SEO, and conversions.",
    benefits: [
      "Custom web apps with modern UI/UX",
      "API development & database design",
      "Performance optimization & SEO",
      "Responsive, mobile-first design",
    ],
    gradient: "from-primary to-secondary",
    iconBg: "bg-primary/10",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "AI & Machine Learning Solutions",
    subtitle: "Data In. Intelligence Out.",
    description:
      "Intelligent systems powered by deep learning, NLP, and LLMs — from recommendation engines to RAG-based knowledge assistants.",
    benefits: [
      "Custom ML model development",
      "NLP & text analysis pipelines",
      "RAG-powered knowledge assistants",
      "Data-driven decision support",
    ],
    gradient: "from-secondary to-accent",
    iconBg: "bg-secondary/10",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Cloud Architecture & DevOps",
    subtitle: "Scale Without Limits.",
    description:
      "AWS infrastructure and DevOps workflows that keep your systems fast, secure, and cost-effective as you grow.",
    benefits: [
      "AWS cloud infrastructure setup",
      "Scalable deployment pipelines",
      "Performance monitoring & optimization",
      "Security-first architecture",
    ],
    gradient: "from-accent to-accent-warm",
    iconBg: "bg-accent/10",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "UI/UX Design & Prototyping",
    subtitle: "Design That Converts.",
    description:
      "Interfaces users love and businesses profit from — guided by user research, brand strategy, and conversion-focused thinking.",
    benefits: [
      "User-centered design process",
      "Interactive prototypes & wireframes",
      "Brand-consistent design systems",
      "Accessibility & usability audits",
    ],
    gradient: "from-accent-warm to-primary",
    iconBg: "bg-accent-warm/10",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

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
            Services
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] mb-5">
            Solutions That Drive
            <br />
            <span className="gradient-text">Business Growth</span>
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Every service is engineered to deliver measurable results.
          </p>
        </motion.div>

        {/* Services */}
        <div className="space-y-6">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div className="p-8 md:p-10 rounded-2xl glass-card relative overflow-hidden">
                {/* Gradient accent line */}
                <div className={`absolute top-0 left-0 w-full h-px bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  {/* Number + Icon */}
                  <div className="flex items-center gap-5 flex-shrink-0">
                    <span className={`text-5xl md:text-6xl font-black bg-gradient-to-br ${service.gradient} bg-clip-text text-transparent opacity-20 group-hover:opacity-50 transition-opacity duration-500`}>
                      {service.num}
                    </span>
                    <div className={`w-14 h-14 rounded-2xl ${service.iconBg} text-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      {service.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold mb-1 tracking-[-0.02em] group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm font-medium text-primary/70 mb-4">
                      {service.subtitle}
                    </p>
                    <p className="text-muted text-sm leading-relaxed mb-6 max-w-2xl">
                      {service.description}
                    </p>

                    {/* Benefits grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.benefits.map((benefit, j) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-2.5 text-sm text-foreground/70 group-hover:text-foreground/90 transition-colors"
                        >
                          <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${service.gradient} flex items-center justify-center flex-shrink-0`}>
                            <span className="text-[10px] font-bold text-background">{j + 1}</span>
                          </div>
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="hidden lg:flex items-center">
                    <div className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300">
                      <svg className="w-5 h-5 text-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-background font-bold text-sm hover:shadow-xl hover:shadow-primary/20 hover:scale-105 transition-all duration-300"
          >
            Start Your Project
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
