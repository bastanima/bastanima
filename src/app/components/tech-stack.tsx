"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Code, Database, Cloud, Layers, Server, Cpu } from "lucide-react";

interface TechItem {
  name: string;
  category: string;
  years: string;
  icon: React.ReactNode;
  color: string;
}

const techStack: TechItem[] = [
  // Frontend
  { name: "Next.js 16", category: "Frontend", years: "5+ years", icon: <Layers className="w-6 h-6" />, color: "#4fd1c5" },
  { name: "React", category: "Frontend", years: "8+ years", icon: <Code className="w-6 h-6" />, color: "#4fd1c5" },
  { name: "TypeScript", category: "Frontend", years: "7+ years", icon: <Code className="w-6 h-6" />, color: "#4fd1c5" },
  
  // Backend
  { name: ".NET Core", category: "Backend", years: "15+ years", icon: <Server className="w-6 h-6" />, color: "#34d399" },
  { name: "C#", category: "Backend", years: "18+ years", icon: <Server className="w-6 h-6" />, color: "#34d399" },
  { name: "Node.js", category: "Backend", years: "10+ years", icon: <Server className="w-6 h-6" />, color: "#34d399" },
  { name: "GraphQL", category: "Backend", years: "5+ years", icon: <Cpu className="w-6 h-6" />, color: "#34d399" },
  
  // Database
  { name: "MongoDB", category: "Database", years: "8+ years", icon: <Database className="w-6 h-6" />, color: "#f5f5f0" },
  { name: "SQL Server", category: "Database", years: "20+ years", icon: <Database className="w-6 h-6" />, color: "#f5f5f0" },
  { name: "MySQL", category: "Database", years: "15+ years", icon: <Database className="w-6 h-6" />, color: "#f5f5f0" },
  
  // Cloud
  { name: "Vercel", category: "Cloud", years: "4+ years", icon: <Cloud className="w-6 h-6" />, color: "#9ca3af" },
  { name: "AWS", category: "Cloud", years: "8+ years", icon: <Cloud className="w-6 h-6" />, color: "#9ca3af" },
  { name: "Firebase", category: "Cloud", years: "6+ years", icon: <Cloud className="w-6 h-6" />, color: "#9ca3af" },
];

const categories = {
  Frontend: { color: "#4fd1c5", gradient: "from-[#4fd1c5] to-[#34d399]" },
  Backend: { color: "#34d399", gradient: "from-[#34d399] to-[#4fd1c5]" },
  Database: { color: "#f5f5f0", gradient: "from-[#f5f5f0] to-[#9ca3af]" },
  Cloud: { color: "#9ca3af", gradient: "from-[#9ca3af] to-[#4fd1c5]" },
};

function TechCard({ tech, index }: { tech: TechItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, y }}
      initial={{ scale: 0.8 }}
      whileInView={{ scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        className="relative p-6 rounded-2xl bg-card/40 backdrop-blur-sm border border-white/5 overflow-hidden"
        whileHover={{
          scale: 1.05,
          borderColor: `${tech.color}40`,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${tech.color}15, transparent 70%)`,
          }}
        />

        {/* Pulsing effect */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30"
          style={{ backgroundColor: tech.color }}
          animate={isHovered ? {
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-4">
          {/* Icon */}
          <motion.div
            className="p-4 rounded-xl bg-card/50 border border-white/10"
            style={{ color: tech.color }}
            animate={isHovered ? {
              rotate: [0, 5, -5, 0],
            } : {}}
            transition={{ duration: 0.5 }}
          >
            {tech.icon}
          </motion.div>

          {/* Tech name */}
          <h3
            className="text-xl tracking-tight"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
            }}
          >
            {tech.name}
          </h3>

          {/* Years of experience */}
          <motion.div
            className="px-4 py-1 rounded-full text-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              backgroundColor: `${tech.color}20`,
              color: tech.color,
              border: `1px solid ${tech.color}40`,
            }}
            animate={isHovered ? {
              scale: [1, 1.1, 1],
            } : {}}
            transition={{ duration: 0.3 }}
          >
            {tech.years}
          </motion.div>

          {/* Category tag */}
          <span
            className="text-xs tracking-widest uppercase opacity-60"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {tech.category}
          </span>
        </div>

        {/* Orbital ring animation */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{
            border: `1px solid ${tech.color}`,
          }}
          animate={isHovered ? {
            rotate: 360,
            scale: [1, 1.05, 1],
          } : {}}
          transition={{ rotate: { duration: 4, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
        />
      </motion.div>
    </motion.div>
  );
}

export function TechStack() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          y: backgroundY,
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(79, 209, 197, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(52, 211, 153, 0.3) 0%, transparent 50%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2
            className="text-[clamp(3rem,8vw,6rem)] mb-6 tracking-tighter leading-none"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
            }}
          >
            <span className="bg-gradient-to-br from-[#f5f5f0] to-[#9ca3af] bg-clip-text text-transparent">
              Technical
              <br />
              Mastery
            </span>
          </h2>
          <p
            className="text-xl text-[#9ca3af] max-w-2xl mx-auto"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
            }}
          >
            Deep expertise across the entire technology stack
          </p>
        </motion.div>

        {/* Category sections */}
        {Object.entries(categories).map(([category, config], catIndex) => (
          <div key={category} className="mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: catIndex * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3
                className="text-4xl mb-2 tracking-tight inline-block"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  background: `linear-gradient(135deg, ${config.gradient.replace('from-', '').replace('to-', ', ')})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {category}
              </h3>
              <motion.div
                className="h-[2px] mt-2 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${config.color}, transparent)`,
                }}
                initial={{ width: 0 }}
                whileInView={{ width: "200px" }}
                transition={{ delay: catIndex * 0.1 + 0.3, duration: 0.8 }}
                viewport={{ once: true }}
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {techStack
                .filter((tech) => tech.category === category)
                .map((tech, index) => (
                  <TechCard key={tech.name} tech={tech} index={index} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}