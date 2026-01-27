import { motion } from 'framer-motion';
import { Twitter, Mail } from 'lucide-react';

/**
 * Footer Component
 * Design: Cyberpunk Minimalism
 * - Links to Terms, Contact, Social
 * - Neon accents and hover effects
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <footer className="relative bg-background border-t border-pink-500/20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.05) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 lg:py-16">
        {/* Main footer content */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Brand */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="text-2xl font-bold font-mono text-white">OnlyMine</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Clone yourself. Monetize your intimacy. 24/7.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://twitter.com/onlymine"
                className="w-10 h-10 rounded-lg bg-card/50 border border-pink-500/20 flex items-center justify-center
                  hover:border-pink-500/50 hover:bg-card/80 transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-pink-500 transition-colors" />
              </a>
              <a
                href="mailto:hello@onlymine.ai"
                className="w-10 h-10 rounded-lg bg-card/50 border border-pink-500/20 flex items-center justify-center
                  hover:border-pink-500/50 hover:bg-card/80 transition-all duration-300 group"
              >
                <Mail className="w-5 h-5 text-gray-400 group-hover:text-pink-500 transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Product */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h4 className="text-white font-mono font-bold">Product</h4>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Security', 'API'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-pink-500 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h4 className="text-white font-mono font-bold">Company</h4>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-pink-500 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h4 className="text-white font-mono font-bold">Legal</h4>
            <ul className="space-y-2">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-pink-500 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        {/* Bottom section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <motion.p className="text-gray-500 text-sm" variants={itemVariants}>
            Copyright {currentYear} OnlyMine. All rights reserved.
          </motion.p>
          <motion.p className="text-gray-500 text-sm" variants={itemVariants}>
            Made with love for creators
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
