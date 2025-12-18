"use client";

import { motion } from "motion/react";
import { Mail, Linkedin, Github, Globe } from "lucide-react";

const socialLinks = [
  { icon: <Mail className="w-5 h-5" />, label: "Email", href: "mailto:contact@nivnet.ir" },
  { icon: <Globe className="w-5 h-5" />, label: "Website", href: "https://nivnet.ir" },
  { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", href: "https://www.linkedin.com/in/nimabastani" },
  { icon: <Github className="w-5 h-5" />, label: "GitHub", href: "https://github.com/niiima" },
];

export function Footer() {
  return (
    <footer className="relative py-20 px-6 overflow-hidden border-t border-white/5">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center gap-12">
          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2
              className="text-6xl mb-4 tracking-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                background: "linear-gradient(135deg, #4fd1c5, #34d399)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Nima Bastani
            </h2>
            <p
              className="text-lg text-[#9ca3af]"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 300,
              }}
            >
              Senior Software Engineer & Full-Stack Cloud Architect
            </p>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                }}
                className="p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-colors"
                aria-label={link.label}
              >
                <div className="text-[#9ca3af] hover:text-primary transition-colors">
                  {link.icon}
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div
            className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
          />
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
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p
              className="text-sm text-[#6b7280]"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              © 2025 Crafted with precision and purpose.
            </p>
            <p
              className="text-xs text-[#4b5563] mt-2"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              25+ years of evolution • From procedural to cloud-native
            </p>
          </motion.div>
        </div>
      </div>

      {/* Decorative gradient orbs */}
      <motion.div
        className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #4fd1c5, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #34d399, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </footer>
  );
}
