"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Code, Database, Cloud, Layers, Server, Cpu } from "lucide-react";
import {
  NextJSIcon, VercelIcon, TailwindIcon, TypeScriptIcon,
  NodeJSIcon, GraphQLIcon, MongoDBIcon, ReactIcon,
  AtlasIcon, CICD, CloudFlareIcon, FirebaseIcon, CSharpIcon, DotNetIcon, SQLIcon, PostgresIcon, MySql,
  ReduxIcon
} from './icons/TechIcons';

const brandColors: Record<string, string> = {
  nextjs: '#cdcda2',     // Black
  react: '#61DAFB',      // Cyan
  typescript: '#3178C6', // Blue
  tailwind: '#06B6D4',   // Cyan
  redux: "#7B5EA7",
  nodejs: '#339933',     // Green
  graphql: '#E10098',    // Pink
  mongodb: '#47A248',    // Green (official leaf color)
  rest: '#6B7280',       // Neutral gray (generic)
  vercel: '#cdcda2',     // Black
  aws: '#FF9900',        // Orange
  atlas: '#47A248',      // Same as MongoDB
  cicd: '#8B5CF6',       // Purple (common for pipelines)
  csharp: '#9B4F96',
  firebase: "#FF8C00",
  dotnet: "#502AD4",
  sql: "#3faa00",
  postgres: "#34638B",
  mysql: "#005883"
};

const techIcons: Record<string, { Icon: React.ComponentType<any>; color: string }> = {
  nextjs: { Icon: NextJSIcon, color: brandColors.nextjs },
  react: { Icon: ReactIcon, color: brandColors.react },
  typescript: { Icon: TypeScriptIcon, color: brandColors.typescript },
  tailwind: { Icon: TailwindIcon, color: brandColors.tailwind },
  nodejs: { Icon: NodeJSIcon, color: brandColors.nodejs },
  graphql: { Icon: GraphQLIcon, color: brandColors.graphql },
  mongodb: { Icon: MongoDBIcon, color: brandColors.mongodb },
  // rest: { Icon: REST, color: brandColors.rest },
  vercel: { Icon: VercelIcon, color: brandColors.vercel },
  aws: { Icon: Cloud, color: brandColors.aws },
  atlas: { Icon: AtlasIcon, color: brandColors.atlas },
  cicd: { Icon: CICD, color: brandColors.cicd },
  csharp: { Icon: CSharpIcon, color: brandColors.csharp },
  firebase: { Icon: FirebaseIcon, color: brandColors.firebase },
  dotnet: { Icon: DotNetIcon, color: brandColors.dotnet },
  sql: { Icon: SQLIcon, color: brandColors.sql },
  postgres: { Icon: PostgresIcon, color: brandColors.postgres },
  mysql: { Icon: MySql, color: brandColors.mysql },
  redux: { Icon: ReduxIcon, color: brandColors.redux }
};
interface TechItem {
  name: string;
  category: string;
  years: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
}

const techStack: TechItem[] = [
  // Frontend
  { name: "Next.js", category: "Frontend", years: "6+ years", icon: <techIcons.nextjs.Icon className="w-6 h-6" color={techIcons.nextjs.color} />, color: techIcons.nextjs.color, bg: "#4fd1c5" },
  { name: "React", category: "Frontend", years: "9+ years", icon: <techIcons.react.Icon className="w-6 h-6" color={techIcons.react.color} />, color: techIcons.mysql.react, bg: "#4fd1c5" },
  { name: "TypeScript", category: "Frontend", years: "7+ years", icon: <techIcons.typescript.Icon className="w-6 h-6" color={techIcons.typescript.color} />, color: techIcons.typescript.color, bg: "#4fd1c5" },
  { name: "redux", category: "Frontend", years: "7+ years", icon: <techIcons.redux.Icon className="w-6 h-6" color={techIcons.redux.color} />, color: techIcons.redux.color, bg: "#4fd1c5" },

  // Backend
  { name: ".NET", category: "Backend", years: "15+ years", icon: <techIcons.dotnet.Icon className="w-6 h-6" color={techIcons.dotnet.color} />, color: techIcons.dotnet.color, bg: "#34d399" },
  { name: "C#", category: "Backend", years: "18+ years", icon: <techIcons.csharp.Icon className="w-6 h-6" color={techIcons.csharp.color} />, color: techIcons.csharp.color, bg: "#34d399" },
  { name: "Node.js", category: "Backend", years: "10+ years", icon: <techIcons.nodejs.Icon className="w-6 h-6" color={techIcons.nodejs.color} />, color: techIcons.nodejs.color, bg: "#34d399" },
  { name: "GraphQL", category: "Backend", years: "6+ years", icon: <techIcons.graphql.Icon className="w-6 h-6" color={techIcons.graphql.color} />, color: techIcons.graphql.color, bg: "#34d399" },

  // Database
  { name: "MongoDB", category: "Database", years: "8+ years", icon: <techIcons.mongodb.Icon className="w-6 h-6" color={techIcons.mongodb.color} />, color: techIcons.mongodb.color, bg: "#f5f5f0" },
  { name: "SQL Server", category: "Database", years: "20+ years", icon: <techIcons.sql.Icon className="w-6 h-6" color={techIcons.sql.color} />, color: techIcons.sql.color, bg: "#f5f5f0" },
  { name: "Postgres", category: "Database", years: "10+ years", icon: <techIcons.postgres.Icon className="w-6 h-6" color={techIcons.postgres.color} />, color: techIcons.postgres.color, bg: "#f5f5f0" },
  { name: "MySql", category: "Database", years: "15+ years", icon: <techIcons.mysql.Icon className="w-6 h-6" color={techIcons.mysql.color} />, color: techIcons.mysql.color, bg: "#f5f5f0" },


  // Cloud
  { name: "Vercel", category: "Cloud", years: "4+ years", icon: <techIcons.vercel.Icon className="w-6 h-6" color={techIcons.vercel.color} />, color: techIcons.vercel.color, bg: "#9ca3af" },
  { name: "AWS", category: "Cloud", years: "8+ years", icon: <Cloud className="w-6 h-6" color={techIcons.aws.color} />, color: techIcons.aws.color, bg: "#9ca3af" },
  { name: "Firebase", category: "Cloud", years: "6+ years", icon: <techIcons.firebase.Icon className="w-6 h-6" color={techIcons.firebase.color} />, color: techIcons.firebase.color, bg: "#9ca3af" },
  { name: "Atlas", category: "Cloud", years: "4+ years", icon: <techIcons.atlas.Icon className="w-6 h-6" color={techIcons.atlas.color} />, color: techIcons.atlas.color, bg: "#9ca3af" }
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
          style={{ backgroundColor: tech.bg }}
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
              backgroundColor: `${tech.bg}20`,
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