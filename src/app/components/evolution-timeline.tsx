// Updated file: app/components/EvolutionTimeline.tsx
// Fixed layout: year and timeline dot properly aligned, content card starts to the right of the dot on all screen sizes

"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface TimelineEra {
  year: string;
  title: string;
  technologies: string[];
  description: string;
}

const eras: TimelineEra[] = [
  {
    year: "1999",
    title: "Procedural Foundations",
    technologies: ["FoxPro", "Database Systems", "Procedural Programming"],
    description: "Building data-centric systems with procedural foundations",
  },
  {
    year: "2005",
    title: "Object-Oriented Era",
    technologies: ["C#", ".NET Framework", "SQL Server", "ASP.NET"],
    description: "Enterprise applications with object-oriented architecture",
  },
  {
    year: "2010",
    title: "Web Evolution",
    technologies: ["JavaScript", "jQuery", "MVC Patterns", "REST APIs"],
    description: "Full-stack web development with modern patterns",
  },
  {
    year: "2015",
    title: "Modern Frontend",
    technologies: ["React", "Node.js", "MongoDB", "ES6+"],
    description: "Component-based architecture and reactive systems",
  },
  {
    year: "2020",
    title: "Cloud-Native",
    technologies: ["Next.js", "TypeScript", "AWS", "Docker", "CI/CD"],
    description: "Scalable cloud infrastructure and DevOps practices",
  },
  {
    year: "2025",
    title: "AI-Ready Systems",
    technologies: ["Next.js 16", "Vercel", "Firebase", "Edge Computing"],
    description: "Modern cloud-first, AI-integrated architectures",
  },
];

function TimelineCard({ era, index }: { era: TimelineEra; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, y, scale }}
      className="relative group"
    >
      {/* Responsive grid: year | dot | content */}
      <div className="grid grid-cols-[auto_auto_1fr] gap-4 md:gap-8 items-start">
        {/* Year - smaller on mobile, fixed width on desktop */}
        <div className="flex justify-end md:w-32 pt-1">
          <motion.div
            className="text-5xl md:text-6xl tracking-tighter text-right leading-none"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              background: "linear-gradient(135deg, #4fd1c5 0%, #34d399 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {era.year}
          </motion.div>
        </div>

        {/* Timeline dot + line */}
        <div className="relative flex flex-col items-center">
          <motion.div
            className="w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(79,209,197,0.5)] z-10"
            whileHover={{ scale: 1.5, boxShadow: "0 0 30px rgba(79, 209, 197, 0.8)" }}
            transition={{ duration: 0.3 }}
          />
          {index < eras.length - 1 && (
            <div className="w-[2px] h-full min-h-[200px] bg-gradient-to-b from-primary/50 to-transparent mt-2" />
          )}
        </div>

        {/* Content card - full width on mobile, starts after dot on desktop */}
        <motion.div
          className="pb-24 md:pb-32"
          whileHover={{ x: 10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative p-8 rounded-xl bg-card/30 backdrop-blur-sm border border-white/5 hover:border-primary/30 transition-colors duration-500">
            <motion.div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "radial-gradient(circle at top left, rgba(79, 209, 197, 0.05), transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <h3
                className="text-3xl mb-3 tracking-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                }}
              >
                {era.title}
              </h3>

              <p
                className="text-[#9ca3af] mb-6 leading-relaxed"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 300,
                }}
              >
                {era.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {era.technologies.map((tech, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 400,
                    }}
                    whileHover={{
                      backgroundColor: "rgba(79, 209, 197, 0.2)",
                      scale: 1.05,
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function EvolutionTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          y: backgroundY,
          backgroundImage: "radial-gradient(circle at 30% 50%, rgba(52, 211, 153, 0.15) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-32 text-center"
        >
          <h2
            className="text-[clamp(3rem,8vw,6rem)] mb-6 tracking-tighter leading-none"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
            }}
          >
            <span className="bg-gradient-to-br from-[#f5f5f0] to-[#9ca3af] bg-clip-text text-transparent">
              25 Years of
              <br />
              Evolution
            </span>
          </h2>
          <p
            className="text-xl text-[#9ca3af] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
            }}
          >
            A journey from procedural programming to cloud-native architectures
          </p>
        </motion.div>

        <div className="space-y-0">
          {eras.map((era, index) => (
            <TimelineCard key={era.year} era={era} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}