import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

/**
 * SuccessStory Component
 * Design: Cyberpunk Minimalism
 * - Sakura benchmark dashboard with metrics
 * - Neon glowing cards with data visualization
 * - Quote section with testimonial
 */

export default function SuccessStory() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          }}
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold font-mono text-white mb-4">
            How Sakura Activated Her{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Long-Tail Fans
            </span>
          </h2>
          <p className="text-gray-400 text-lg">From zero engagement to $3,240/month in 30 days</p>
        </motion.div>

        {/* Dashboard */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Earnings Card */}
          <motion.div
            className="relative p-8 rounded-lg neon-border bg-card/50 backdrop-blur-sm border border-pink-500/30"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 20px rgba(236, 72, 153, 0.1)',
              }}
            />
            <div className="relative">
              <p className="text-pink-400 text-sm font-mono uppercase tracking-wider mb-2">New Monthly Revenue</p>
              <h3 className="text-4xl lg:text-5xl font-bold font-mono text-pink-500 mb-4">$3,240</h3>
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>+18.7% growth rate</span>
              </div>
            </div>
          </motion.div>

          {/* Active Fans Card */}
          <motion.div
            className="relative p-8 rounded-lg neon-border bg-card/50 backdrop-blur-sm border border-purple-500/30"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 20px rgba(168, 85, 247, 0.1)',
              }}
            />
            <div className="relative">
              <p className="text-purple-400 text-sm font-mono uppercase tracking-wider mb-2">Long-Tail Fans Activated</p>
              <h3 className="text-4xl lg:text-5xl font-bold font-mono text-purple-500 mb-4">1,205</h3>
              <div className="text-gray-400 text-sm">Mid-tier fans converted to paying</div>
            </div>
          </motion.div>

          {/* Messages Card */}
          <motion.div
            className="relative p-8 rounded-lg neon-border bg-card/50 backdrop-blur-sm border border-cyan-500/30"
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 20px rgba(6, 182, 212, 0.1)',
              }}
            />
            <div className="relative">
              <p className="text-cyan-400 text-sm font-mono uppercase tracking-wider mb-2">AI Interactions</p>
              <h3 className="text-4xl lg:text-5xl font-bold font-mono text-cyan-500 mb-4">45,000+</h3>
              <div className="text-gray-400 text-sm">Handled by AI (she saved 60+ hours)</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quote */}
        <motion.div
          className="relative max-w-2xl mx-auto p-8 rounded-lg border border-pink-500/30 bg-card/30 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div
            className="absolute inset-0 rounded-lg pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 30px rgba(236, 72, 153, 0.15)',
            }}
          />
          <div className="relative text-center">
            <p className="text-xl lg:text-2xl font-light text-white mb-4 leading-relaxed">
              "OnlyMine let me monetize my fans without burning out. My mid-tier fans finally have a way to interact with me affordably, and I get paid while I sleep. It is literally a money printer."
            </p>
            <p className="text-pink-400 font-mono font-bold">— Sakura, OnlyMine Creator</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
