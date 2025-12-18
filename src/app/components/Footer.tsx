import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-20 px-8 bg-gradient-to-t from-[#0f1419] to-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Top section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-[clamp(2rem,5vw,3.5rem)] text-[#f5f5f0] mb-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              letterSpacing: '0.02em'
            }}
          >
            Let's Build Something Remarkable
          </h2>
          <p 
            className="text-[1.1rem] text-[#a0a0a8] max-w-2xl mx-auto mb-8"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Available for technical leadership, architecture consulting, and full-stack development
          </p>

          {/* Contact button */}
          <motion.a
            href="mailto:contact@nivnet.ir"
            className="inline-block px-10 py-4 rounded-full backdrop-blur-sm"
            style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.2))',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#10b981',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.1rem',
              fontWeight: 500
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 40px rgba(16, 185, 129, 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="h-px w-full mb-8"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.3), transparent)'
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />

        {/* Bottom section */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div 
            className="text-[0.95rem] text-[#808088]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            © {currentYear} Nima Bastani. Crafted with precision.
          </div>

          <div className="flex gap-6">
            <motion.a
              href="https://nivnet.ir"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.95rem] text-[#a0a0a8] hover:text-[#10b981] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
              whileHover={{ y: -2 }}
            >
              Nivnet.ir
            </motion.a>
            <motion.a
              href="mailto:contact@nivnet.ir"
              className="text-[0.95rem] text-[#a0a0a8] hover:text-[#10b981] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
              whileHover={{ y: -2 }}
            >
              Email
            </motion.a>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 pointer-events-none">
          <motion.div
            className="w-full h-full rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.05), transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </div>
      </div>
    </footer>
  );
}
