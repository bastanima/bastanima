import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface Era {
  year: string;
  title: string;
  description: string;
  tech: string[];
  color: string;
}

const eras: Era[] = [
  {
    year: '1999',
    title: 'The Foundation',
    description: 'Started with FoxPro — procedural programming and database-centric systems',
    tech: ['FoxPro', 'Procedural Programming', 'Database Systems'],
    color: 'rgba(251, 191, 36, 0.6)'
  },
  {
    year: '2005',
    title: 'Enterprise Era',
    description: 'Transitioned to .NET and C# — building scalable enterprise applications',
    tech: ['C#', '.NET Framework', 'SQL Server', 'ASP.NET'],
    color: 'rgba(168, 85, 247, 0.6)'
  },
  {
    year: '2012',
    title: 'Web Revolution',
    description: 'Embraced modern web — Node.js, responsive design, and RESTful APIs',
    tech: ['Node.js', 'JavaScript', 'REST APIs', 'MongoDB'],
    color: 'rgba(59, 130, 246, 0.6)'
  },
  {
    year: '2018',
    title: 'React & Modern Stack',
    description: 'Mastered component-based architecture and cloud deployment',
    tech: ['React', 'Redux', 'AWS', 'Firebase', 'Webpack'],
    color: 'rgba(6, 182, 212, 0.6)'
  },
  {
    year: '2025',
    title: 'Cloud-Native Mastery',
    description: 'Leading with Next.js 16, cloud architecture, and AI-ready systems',
    tech: ['Next.js 16', 'TypeScript', 'Vercel', 'Cloud Architecture'],
    color: 'rgba(16, 185, 129, 0.6)'
  }
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  return (
    <section ref={containerRef} className="relative py-32 px-8 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          className="mb-24 text-center"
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
            25 Years of Evolution
          </h2>
          <p 
            className="text-[clamp(1rem,2vw,1.2rem)] text-[#10b981]/80 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            A journey from procedural foundations to cloud-native architecture
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-32">
          {/* Vertical line */}
          <motion.div 
            className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 origin-top"
            style={{
              background: 'linear-gradient(180deg, rgba(16, 185, 129, 0) 0%, rgba(16, 185, 129, 0.3) 20%, rgba(16, 185, 129, 0.3) 80%, rgba(16, 185, 129, 0) 100%)',
              scaleY: useTransform(scrollYProgress, [0, 0.9], [0, 1])
            }}
          />

          {eras.map((era, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <TimelineItem 
                key={era.year} 
                era={era} 
                index={index} 
                isEven={isEven}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ era, index, isEven }: { era: Era; index: number; isEven: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const x = useTransform(scrollYProgress, [0, 0.5], [isEven ? -100 : 100, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <motion.div 
      ref={ref}
      className="relative flex items-center"
      style={{ opacity }}
    >
      {/* Content */}
      <motion.div
        className={`w-[calc(50%-3rem)] ${isEven ? 'ml-auto text-right pr-12' : 'pl-12'}`}
        style={{ x, scale }}
      >
        <div className="inline-block">
          {/* Year badge */}
          <motion.div 
            className="inline-block mb-4 px-6 py-2 rounded-full backdrop-blur-sm"
            style={{
              background: `linear-gradient(135deg, ${era.color}15, ${era.color}05)`,
              border: `1px solid ${era.color}30`
            }}
            whileHover={{ scale: 1.05 }}
          >
            <span 
              className="text-[1.1rem] tracking-wider"
              style={{ 
                fontFamily: "'JetBrains Mono', monospace",
                color: era.color
              }}
            >
              {era.year}
            </span>
          </motion.div>

          {/* Title */}
          <h3 
            className="text-[clamp(1.5rem,3vw,2.2rem)] text-[#f5f5f0] mb-3"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400
            }}
          >
            {era.title}
          </h3>

          {/* Description */}
          <p 
            className="text-[1rem] text-[#a0a0a8] mb-4 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {era.description}
          </p>

          {/* Tech tags */}
          <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-end' : 'justify-start'}`}>
            {era.tech.map((tech) => (
              <motion.span
                key={tech}
                className="px-3 py-1 text-[0.85rem] rounded-md backdrop-blur-sm"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#c0c0c8',
                  fontFamily: "'JetBrains Mono', monospace"
                }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(255, 255, 255, 0.05)'
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Center dot */}
      <motion.div
        className="absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full"
        style={{
          background: era.color,
          boxShadow: `0 0 20px ${era.color}, 0 0 40px ${era.color}40`
        }}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
      >
        <motion.div
          className="w-full h-full rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 0, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            background: era.color
          }}
        />
      </motion.div>
    </motion.div>
  );
}
