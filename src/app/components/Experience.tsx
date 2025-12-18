import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Rocket, Users, Layers, Award, TrendingUp } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  icon: any;
  color: string;
}

const experiences: ExperienceItem[] = [
  {
    title: 'Founder & Technical Lead',
    company: 'Nivnet.ir',
    period: 'Web Development & Cloud Solutions Company',
    description: 'Leading a team of developers in designing and delivering cloud-native, enterprise-grade applications for high-traffic environments.',
    highlights: [
      'Architected scalable backend services using Node.js, Python, Go, .NET Core, and C#',
      'Implemented CI/CD pipelines and modern DevOps practices',
      'Led cloud infrastructure and data center management systems',
      'Delivered customized solutions for IT, finance, and e-commerce sectors',
      'Mentored junior developers and defined architectural standards'
    ],
    icon: Rocket,
    color: 'rgba(16, 185, 129, 0.8)'
  },
  {
    title: 'Senior Software Engineer',
    company: 'Full-Stack Development',
    period: '1999 – Present',
    description: '25+ years of hands-on experience building scalable, high-performance applications from procedural database systems to modern cloud-native architectures.',
    highlights: [
      'Built data-driven systems from FoxPro to modern cloud platforms',
      'Created modern web applications using React, Next.js, and GraphQL',
      'Architected secure authentication and authorization systems',
      'Developed cross-platform desktop applications using Electron',
      'Applied AGILE methodologies and clean architecture principles'
    ],
    icon: Award,
    color: 'rgba(6, 182, 212, 0.8)'
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative py-32 px-8 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-[clamp(2.5rem,6vw,4.5rem)] text-[#f5f5f0] mb-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              letterSpacing: '0.01em'
            }}
          >
            Leadership & Impact
          </h2>
          <p 
            className="text-[clamp(1rem,2vw,1.2rem)] text-[#10b981]/80 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Building teams, shaping architecture, and delivering excellence
          </p>
        </motion.div>

        {/* Experience cards */}
        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.company} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ experience, index }: { experience: ExperienceItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  const Icon = experience.icon;

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, y, scale }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="relative p-10 rounded-3xl backdrop-blur-sm overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
        whileHover={{ 
          scale: 1.01,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          borderColor: `${experience.color}40`
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-0"
          style={{
            background: `radial-gradient(circle at 0% 0%, ${experience.color}08, transparent 60%)`
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Animated corner accents */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32"
          style={{
            background: `radial-gradient(circle at 100% 0%, ${experience.color}15, transparent 70%)`,
            opacity: 0
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="relative z-10">
          {/* Header with icon */}
          <div className="flex items-start gap-6 mb-6">
            <motion.div
              className="flex-shrink-0"
              animate={{ 
                rotate: isHovered ? [0, -5, 5, 0] : 0,
                scale: isHovered ? 1.05 : 1
              }}
              transition={{ duration: 0.5 }}
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${experience.color}20`,
                  border: `2px solid ${experience.color}40`,
                  boxShadow: `0 0 30px ${experience.color}20`
                }}
              >
                <Icon size={32} style={{ color: experience.color }} />
              </div>
            </motion.div>

            <div className="flex-1">
              <h3 
                className="text-[clamp(1.8rem,3vw,2.5rem)] text-[#f5f5f0] mb-2"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 500
                }}
              >
                {experience.title}
              </h3>
              <div 
                className="text-[1.2rem] mb-2"
                style={{ 
                  color: experience.color,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500
                }}
              >
                {experience.company}
              </div>
              <div 
                className="text-[1rem] text-[#a0a0a8]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {experience.period}
              </div>
            </div>
          </div>

          {/* Description */}
          <p 
            className="text-[1.1rem] text-[#c0c0c8] mb-6 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {experience.description}
          </p>

          {/* Highlights */}
          <div className="space-y-3">
            {experience.highlights.map((highlight, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2.5"
                  style={{
                    background: experience.color,
                    boxShadow: `0 0 10px ${experience.color}80`
                  }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
                <p 
                  className="text-[1rem] text-[#b0b0b8] leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {highlight}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative elements */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-1 origin-left"
          style={{
            background: `linear-gradient(90deg, ${experience.color}, transparent)`,
            scaleX: 0
          }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}
