"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Building2, Users, Rocket, Award, GitBranch, Shield } from "lucide-react";

interface ExperienceCard {
  icon: React.ReactNode;
  title: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  gradient: string;
}

const experiences: ExperienceCard[] = [
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Founder & Technical Lead",
    company: "Nivnet.ir",
    period: "Web Development & Cloud Solutions Company",
    description: "Leading a team of developers in designing and maintaining cloud infrastructure and data center management systems.",
    highlights: [
      "Architected scalable backend services using Node.js, .NET Core, and C#",
      "Implemented CI/CD pipelines and modern DevOps practices",
      "Delivered customized solutions for IT, finance, and e-commerce sectors",
      "Managed project timelines, code reviews, and architectural standards",
    ],
    gradient: "from-[#4fd1c5] to-[#34d399]",
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Senior Software Engineer",
    company: "Full-Stack Development",
    period: "1999 – Present",
    description: "Evolved from procedural database systems to modern cloud-native architectures over 25+ years.",
    highlights: [
      "Built enterprise platforms from FoxPro to .NET Core and Node.js",
      "Created modern web applications using React, Next.js, and GraphQL",
      "Architected secure authentication and authorization systems",
      "Developed cross-platform desktop applications using Electron",
    ],
    gradient: "from-[#34d399] to-[#4fd1c5]",
  },
];

const skills = [
  { icon: <Users className="w-5 h-5" />, label: "Team Leadership", color: "#4fd1c5" },
  { icon: <GitBranch className="w-5 h-5" />, label: "System Architecture", color: "#34d399" },
  { icon: <Shield className="w-5 h-5" />, label: "Security & Auth", color: "#4fd1c5" },
  { icon: <Award className="w-5 h-5" />, label: "Best Practices", color: "#34d399" },
];

function ExperienceCardComponent({ experience, index }: { experience: ExperienceCard; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [15, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        opacity,
        y,
        rotateX,
        transformPerspective: 1000,
      }}
      className="group relative"
    >
      <motion.div
        className="relative p-10 rounded-3xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-white/10 overflow-hidden"
        whileHover={{
          y: -10,
          borderColor: "rgba(79, 209, 197, 0.3)",
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: `linear-gradient(135deg, ${experience.gradient.replace('from-', '').replace('to-', ', ')}15)`,
          }}
        />

        {/* Floating particles effect */}
        <motion.div
          className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-0 group-hover:opacity-20"
          style={{
            background: `linear-gradient(135deg, ${experience.gradient.replace('from-', '').replace('to-', ', ')})`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10">
          {/* Icon and header */}
          <div className="flex items-start gap-6 mb-8">
            <motion.div
              className="p-4 rounded-2xl bg-card/70 border border-white/10"
              style={{
                background: `linear-gradient(135deg, ${experience.gradient.replace('from-', '').replace('to-', ', ')}20)`,
              }}
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <div style={{ color: experience.gradient.includes('4fd1c5') ? '#4fd1c5' : '#34d399' }}>
                {experience.icon}
              </div>
            </motion.div>

            <div className="flex-1">
              <h3
                className="text-3xl mb-2 tracking-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                }}
              >
                {experience.title}
              </h3>
              <p
                className="text-xl text-primary mb-1"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                }}
              >
                {experience.company}
              </p>
              <p
                className="text-sm text-[#9ca3af]"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {experience.period}
              </p>
            </div>
          </div>

          {/* Description */}
          <p
            className="text-lg text-[#9ca3af] mb-8 leading-relaxed"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
            }}
          >
            {experience.description}
          </p>

          {/* Highlights */}
          <div className="space-y-4">
            {experience.highlights.map((highlight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 group/item"
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"
                  whileHover={{ scale: 2, boxShadow: "0 0 10px rgba(79, 209, 197, 0.8)" }}
                />
                <p
                  className="text-[#d1d5db] leading-relaxed group-hover/item:text-foreground transition-colors"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 300,
                  }}
                >
                  {highlight}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative corner gradient */}
        <div
          className="absolute bottom-0 right-0 w-32 h-32 opacity-20"
          style={{
            background: `radial-gradient(circle at bottom right, ${experience.gradient.replace('from-', '').split(' ')[0]}, transparent 70%)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export function ExperienceSection() {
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
      {/* Background effects */}
      <motion.div
        className="absolute inset-0 opacity-15"
        style={{
          y: backgroundY,
          backgroundImage: `
            radial-gradient(circle at 10% 20%, rgba(79, 209, 197, 0.4) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(52, 211, 153, 0.4) 0%, transparent 40%)
          `,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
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
              Leadership &<br />Experience
            </span>
          </h2>
          <p
            className="text-xl text-[#9ca3af] max-w-2xl mx-auto mb-12"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
            }}
          >
            Building teams, defining architecture, and delivering excellence
          </p>

          {/* Skills badges */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-card/50 backdrop-blur-sm border border-white/10"
                style={{ borderColor: `${skill.color}40` }}
              >
                <div style={{ color: skill.color }}>{skill.icon}</div>
                <span
                  className="text-sm"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  {skill.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Experience cards */}
        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <ExperienceCardComponent key={index} experience={experience} index={index} />
          ))}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <div className="relative inline-block">
            <motion.div
              className="absolute inset-0 blur-3xl opacity-30"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                background: "linear-gradient(135deg, #4fd1c5, #34d399)",
              }}
            />
            <h3
              className="relative text-5xl tracking-tight px-8 py-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                background: "linear-gradient(135deg, #4fd1c5, #34d399)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Ready for the next challenge
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
