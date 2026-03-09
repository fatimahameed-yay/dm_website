"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";

function AnimatedCounter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, target, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, target]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return (
    <div className="text-center">
      <span ref={ref} className="text-3xl md:text-4xl font-bold text-primary counter-value">
        0{suffix}
      </span>
      <p className="text-xs text-muted mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
}

const skills = [
  { category: "Languages", items: ["Python", "C++", "Java", "JavaScript", "TypeScript", "C#", "SQL"], color: "#00d4aa" },
  { category: "Frontend", items: ["React", "Next.js", "HTML/CSS", "Tailwind", "React Native"], color: "#0984e3" },
  { category: "Backend & DB", items: ["Node.js", "FastAPI", "MongoDB", "SQL", "REST APIs"], color: "#a855f7" },
  { category: "AI / ML", items: ["Deep Learning", "NLP", "RAG", "LLMs", "Computer Vision"], color: "#f97316" },
  { category: "Cloud & DevOps", items: ["AWS", "Git", "Linux", "Docker", "Networking"], color: "#00d4aa" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};



export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block px-4 py-1.5 rounded-full glass-card text-xs font-mono text-primary tracking-widest uppercase mb-4"
          >
            Who I Am
          </motion.span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em]">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-block"
            >
              Turning Problems Into
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="gradient-text inline-block"
            >
              Elegant Solutions
            </motion.span>
          </h2>
        </motion.div>

        {/* Bento Grid — 3 equal columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          {/* Bio Card */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="p-7 rounded-2xl glass-card relative overflow-hidden"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent origin-left"
            />
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-lg font-bold text-background flex-shrink-0"
              >
                FH
              </motion.div>
              <div>
                <h3 className="text-lg font-bold leading-tight">Fatima Hameed</h3>
                <p className="text-xs text-primary font-mono">Software Engineer & AI Developer</p>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-5">
              CS student at <span className="text-foreground font-medium">FAST-NUCES Islamabad</span> specialising
              in Generative AI, Deep Learning, and Full-Stack Development.
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-foreground/5">
              <AnimatedCounter target={10} suffix="+" label="Projects" />
              <div className="w-px h-8 bg-foreground/5" />
              <AnimatedCounter target={4} suffix="+" label="Years" />
              <div className="w-px h-8 bg-foreground/5" />
              <AnimatedCounter target={15} suffix="+" label="Technologies" />
            </div>
          </motion.div>

          {/* Achievements Card */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="p-7 rounded-2xl glass-card"
          >
            <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-5">Achievements</h4>
            <div className="space-y-4">
              {[
                { icon: "🏆", text: "Federal Govt Merit Scholarship (2022-2026)" },
                { icon: "📋", text: "Dean's List — Fall 2024, Fall 2025" },
                { icon: "☁️", text: "AWS Cloud Foundations Certified" },
                { icon: "🎓", text: "Full Tuition Scholarship at College" },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3 cursor-default"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 400 }}
                    className="text-lg"
                  >
                    {item.icon}
                  </motion.span>
                  <p className="text-sm text-muted leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Work Experience Card */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            className="p-7 rounded-2xl glass-card relative overflow-hidden"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-accent/10 to-transparent rounded-full blur-2xl"
            />
            <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-5">Experience</h4>
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 250 }}
                className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A17.893 17.893 0 0112 15c-3.183 0-6.22-.83-8.84-2.328M12 12V3m0 0L8 7m4-4l4 4M3 18v-1a4 4 0 014-4h10a4 4 0 014 4v1" />
                </svg>
              </motion.div>
              <div>
                <p className="font-semibold text-sm leading-tight">UI/UX Designer & Frontend Dev</p>
                <p className="text-xs text-muted">NCRA-UAV Lab, FAST Islamabad</p>
              </div>
            </div>
            <p className="text-xs text-muted/70 mb-3">June 2025 — Aug 2025</p>
            <p className="text-sm text-muted leading-relaxed mb-4">
              Built the Ground Control System interface for real-time drone navigation at FAST Islamabad.
            </p>
            <div className="space-y-2">
              {[
                "Real-time telemetry dashboard UI",
                "Mission planning interface design",
                "Responsive component library",
                "Cross-team design system",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.08, type: "spring", stiffness: 400 }}
                    className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"
                  />
                  <span className="text-xs text-muted">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 mb-12"
        >
          <h3 className="text-center text-2xl md:text-3xl font-bold tracking-[-0.02em]">
            My Technical <span className="gradient-text">Arsenal</span>
          </h3>
        </motion.div>

        {/* Skills grid — 3 cols top, 2 cols bottom centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className={`p-5 rounded-2xl glass-card group relative overflow-hidden${
                gi >= 3 ? " sm:col-span-1 lg:col-start-" + (gi === 3 ? "1" : "2") : ""
              }`}
            >
              {/* Top accent */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1 + 0.2, duration: 0.5 }}
                className="absolute top-0 left-0 w-full h-[2px] origin-left"
                style={{ backgroundColor: group.color }}
              />

              {/* Category label */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: group.color }} />
                <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-muted group-hover:text-foreground transition-colors">
                  {group.category}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: gi * 0.08 + si * 0.05 + 0.3,
                      duration: 0.4,
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="px-3 py-1.5 text-xs rounded-lg cursor-default transition-colors duration-300 border"
                    style={{
                      borderColor: `${group.color}20`,
                      backgroundColor: `${group.color}08`,
                      color: `${group.color}cc`,
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
