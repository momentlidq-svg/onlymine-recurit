import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * HeroSection Component
 * Design: Cyberpunk Minimalism
 * - Split-screen layout with real photo vs AI interface
 * - Neon pink gradient CTA button
 * - Fade-in animations on scroll
 */

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative min-h-screen w-full bg-background grid-bg overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          y: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 lg:py-32 flex items-center min-h-screen">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.2, delayChildren: 0.1 }}
        >
          {/* Left side - Text content */}
          <motion.div className="space-y-6 lg:space-y-8" variants={itemVariants}>
            <div className="space-y-4">
              <motion.h1
                className="text-4xl lg:text-6xl font-bold font-mono text-white leading-tight"
                variants={itemVariants}
                transition={{ duration: 0.6 }}
              >
                Your Fans Want{' '}
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Closer.
                </span>{' '}
                We Help You{' '}
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Monetize It.
                </span>
              </motion.h1>

              <motion.p
                className="text-lg lg:text-xl text-gray-300 leading-relaxed font-light"
                variants={itemVariants}
              >
                Turn fan connection into revenue. Your mid-tier fans are ready to pay for closer access. We handle the platform—you keep the earnings and control.
              </motion.p>
            </div>

            {/* CTA Button */}
            <motion.div variants={itemVariants}>
              <button
                className="group relative px-8 py-4 font-mono font-bold text-white uppercase tracking-wider text-lg
                  bg-gradient-to-r from-pink-500 to-purple-600 
                  border border-pink-400/50
                  rounded-lg
                  transition-all duration-300 ease-out
                  hover:shadow-[0_0_30px_rgba(236,72,153,0.6),inset_0_0_10px_rgba(255,255,255,0.2)]
                  hover:scale-105
                  active:scale-95
                  flex items-center gap-2"
              >
                Start Earning (Beta Access)
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              className="flex items-center gap-4 pt-4 text-sm text-gray-400"
              variants={itemVariants}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-pink-500 rounded-full" />
                <span>Enterprise-grade privacy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full" />
                <span>You own your IP</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Visual */}
          <motion.div
            className="relative h-96 lg:h-full min-h-96"
            variants={itemVariants}
          >
            <motion.img
              src="/images/hero-ai-clone.png"
              alt="AI Clone Interface"
              className="w-full h-full object-cover rounded-lg neon-border"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            />
            {/* Glow effect overlay */}
            <motion.div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 40px rgba(236, 72, 153, 0.2)',
              }}
              animate={{
                boxShadow: [
                  'inset 0 0 40px rgba(236, 72, 153, 0.2)',
                  'inset 0 0 60px rgba(236, 72, 153, 0.4)',
                  'inset 0 0 40px rgba(236, 72, 153, 0.2)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-pink-500/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-pink-500 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
