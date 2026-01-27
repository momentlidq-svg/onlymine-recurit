import { motion } from 'framer-motion';
import { DollarSign, Shield, Zap } from 'lucide-react';

/**
 * ValueProposition Component
 * Design: Cyberpunk Minimalism
 * - 3-column grid layout with neon borders
 * - Icons with glow effects
 * - Staggered entrance animations
 */

interface ValueCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

const valueCards: ValueCard[] = [
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: 'Activate Long-Tail Fans',
    description: 'Convert your mid-tier fans into paying subscribers. Those who love you but cannot afford premium access now have an affordable way to interact.',
    gradient: 'from-pink-500 to-pink-600',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Manage at Scale',
    description: 'Your AI responds in your voice, your style, your personality. Fans feel connected to YOU, not a bot. You stay in control.',
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Reclaim Your Time',
    description: 'Stop spending hours replying to fans. AI handles the volume. You focus on content creation and building your brand.',
    gradient: 'from-cyan-500 to-cyan-600',
  },
];

export default function ValueProposition() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background grid-bg overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.1, 1] }}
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
            Why Top Creators Use{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              OnlyMine
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The AI OnlyFans for creators who want to earn more without working more
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {valueCards.map((card, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-lg neon-border bg-card/50 backdrop-blur-sm
                hover:bg-card/80 transition-all duration-300
                border border-pink-500/20 hover:border-pink-500/50"
              variants={cardVariants}
              whileHover={{ y: -5 }}
            >
              {/* Card background glow */}
              <div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)`,
                }}
              />

              {/* Icon */}
              <motion.div
                className={`relative mb-4 w-12 h-12 rounded-lg bg-gradient-to-br ${card.gradient} 
                  flex items-center justify-center text-white
                  group-hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all duration-300`}
                whileHover={{ scale: 1.1 }}
              >
                {card.icon}
              </motion.div>

              {/* Content */}
              <h3 className="relative text-xl font-bold font-mono text-white mb-3">
                {card.title}
              </h3>
              <p className="relative text-gray-300 leading-relaxed text-sm">
                {card.description}
              </p>

              {/* Hover indicator */}
              <motion.div
                className="relative mt-4 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
