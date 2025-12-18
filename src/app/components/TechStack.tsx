import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { Code, Database, Cloud, Server, Terminal, Layers, Sparkles, Rocket } from 'lucide-react';

interface TechItem {
  name: string;
  icon: any;
  experience: string;
  category: string;
  color: string;
}

const techStack: TechItem[] = [
  // Frontend
  { name: 'Next.js 16', icon: Rocket, experience: '5+ years', category: 'Frontend', color: 'rgba(16, 185, 129, 0.8)' },
  { name: 'React', icon: Code, experience: '8+ years', category: 'Frontend', color: 'rgba(16, 185, 129, 0.8)' },
  { name: 'TypeScript', icon: Terminal, experience: '6+ years', category: 'Frontend', color: 'rgba(16, 185, 129, 0.8)' },
  
  // Backend
  { name: '.NET Core', icon: Server, experience: '15+ years', category: 'Backend', color: 'rgba(168, 85, 247, 0.8)' },
  { name: 'C#', icon: Code, experience: '20+ years', category: 'Backend', color: 'rgba(168, 85, 247, 0.8)' },
  { name: 'Node.js', icon: Terminal, experience: '10+ years', category: 'Backend', color: 'rgba(168, 85, 247, 0.8)' },
  
  // Cloud
  { name: 'Vercel', icon: Cloud, experience: '4+ years', category: 'Cloud', color: 'rgba(6, 182, 212, 0.8)' },
  { name: 'AWS', icon: Cloud, experience: '8+ years', category: 'Cloud', color: 'rgba(6, 182, 212, 0.8)' },
  { name: 'Firebase', icon: Sparkles, experience: '6+ years', category: 'Cloud', color: 'rgba(6, 182, 212, 0.8)' },
  
  // Database
  { name: 'MongoDB', icon: Database, experience: '10+ years', category: 'Database', color: 'rgba(251, 191, 36, 0.8)' },
  { name: 'SQL Server', icon: Database, experience: '18+ years', category: 'Database', color: 'rgba(251, 191, 36, 0.8)' },
  { name: 'MySQL', icon: Database, experience: '15+ years', category: 'Database', color: 'rgba(251, 191, 36, 0.8)' },
];

const categories = [
  { name: 'Frontend', color: 'rgba(16, 185, 129, 0.8)', bg: 'rgba(16, 185, 129, 0.1)' },
  { name: 'Backend', color: 'rgba(168, 85, 247, 0.8)', bg: 'rgba(168, 85, 247, 0.1)' },
  { name: 'Cloud', color: 'rgba(6, 182, 212, 0.8)', bg: 'rgba(6, 182, 212, 0.1)' },
  { name: 'Database', color: 'rgba(251, 191, 36, 0.8)', bg: 'rgba(251, 191, 36, 0.1)' },
];

export function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section ref={containerRef} className="relative py-32 px-8 bg-gradient-to-b from-[#0a0a0f] to-[#111118]">
      <div className="max-w-7xl mx-auto">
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
            Technical Mastery
          </h2>
          <p 
            className="text-[clamp(1rem,2vw,1.2rem)] text-[#10b981]/80 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Full-stack expertise across modern and enterprise technologies
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div 
          className="flex justify-center gap-4 mb-16 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.button
            onClick={() => setSelectedCategory(null)}
            className="px-6 py-3 rounded-full backdrop-blur-sm transition-all"
            style={{
              background: selectedCategory === null ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: selectedCategory === null ? '#f5f5f0' : '#a0a0a8',
              fontFamily: "'Inter', sans-serif"
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All
          </motion.button>
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className="px-6 py-3 rounded-full backdrop-blur-sm transition-all"
              style={{
                background: selectedCategory === cat.name ? cat.bg : 'rgba(255, 255, 255, 0.03)',
                border: `1px solid ${selectedCategory === cat.name ? cat.color + '50' : 'rgba(255, 255, 255, 0.1)'}`,
                color: selectedCategory === cat.name ? cat.color : '#a0a0a8',
                fontFamily: "'Inter', sans-serif"
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Tech grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack
            .filter(tech => !selectedCategory || tech.category === selectedCategory)
            .map((tech, index) => (
              <TechCard key={tech.name} tech={tech} index={index} />
            ))}
        </div>
      </div>
    </section>
  );
}

function TechCard({ tech, index }: { tech: TechItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = tech.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1]
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div
        className="relative p-8 rounded-2xl backdrop-blur-sm overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
        whileHover={{ 
          scale: 1.02,
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          borderColor: `${tech.color}40`
        }}
      >
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 opacity-0"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${tech.color}10, transparent 70%)`
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <motion.div 
            className="mb-4 inline-block"
            animate={{ 
              rotate: isHovered ? [0, -10, 10, -10, 0] : 0 
            }}
            transition={{ duration: 0.5 }}
          >
            <div 
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: `${tech.color}15`,
                border: `1px solid ${tech.color}30`
              }}
            >
              <Icon 
                size={28} 
                style={{ color: tech.color }}
              />
            </div>
          </motion.div>

          {/* Tech name */}
          <h3 
            className="text-[1.4rem] text-[#f5f5f0] mb-2"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500
            }}
          >
            {tech.name}
          </h3>

          {/* Experience */}
          <div className="flex items-center gap-3">
            <span 
              className="text-[0.9rem] px-3 py-1 rounded-full"
              style={{
                background: `${tech.color}15`,
                color: tech.color,
                fontFamily: "'JetBrains Mono', monospace"
              }}
            >
              {tech.experience}
            </span>
            <span 
              className="text-[0.85rem] text-[#a0a0a8]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {tech.category}
            </span>
          </div>

          {/* Animated pulse */}
          <motion.div
            className="absolute top-4 right-4 w-2 h-2 rounded-full"
            style={{
              background: tech.color,
              boxShadow: `0 0 10px ${tech.color}`
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.8, 0.3, 0.8]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.2
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
