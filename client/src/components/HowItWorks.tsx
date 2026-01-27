import { motion } from 'framer-motion';
import { Upload, Settings, Share2 } from 'lucide-react';

/**
 * HowItWorks Component
 * Design: Cyberpunk Minimalism
 * - 3-step process with icons and descriptions
 * - Numbered steps with connecting lines
 * - Staggered animations
 */

interface Step {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}

const steps: Step[] = [
  {
    number: 1,
    icon: <Upload className="w-8 h-8" />,
    title: 'Connect Your Fans',
    description: 'Import your existing fan base or create a new channel',
    details: ['Link your social accounts', 'Invite fans directly', 'Build your subscriber list'],
  },
  {
    number: 2,
    icon: <Settings className="w-8 h-8" />,
    title: 'Train Your AI',
    description: 'Upload photos and define your personality so AI responds like you',
    details: ['Your communication style', 'Favorite topics & interests', 'Tone and personality traits'],
  },
  {
    number: 3,
    icon: <Share2 className="w-8 h-8" />,
    title: 'Start Earning',
    description: 'Your AI handles fan interactions 24/7. You earn passive income',
    details: ['Fans pay for interactions', 'You earn 50% commission', 'Zero effort required'],
  },
];

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%)',
          }}
          animate={{ y: [0, 30, 0] }}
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
            Get Started in{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              3 Steps
            </span>
          </h2>
          <p className="text-gray-400 text-lg">From zero to earning in less than 15 minutes</p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Connecting lines (desktop only) */}
          <svg
            className="hidden md:block absolute top-1/4 left-0 right-0 w-full h-32 pointer-events-none"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="50"
              x2="1200"
              y2="50"
              stroke="url(#gradient)"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ strokeDashoffset: 1200 }}
              whileInView={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.5, delay: 0.3 }}
              viewport={{ once: true }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(236, 72, 153, 0.3)" />
                <stop offset="50%" stopColor="rgba(168, 85, 247, 0.3)" />
                <stop offset="100%" stopColor="rgba(6, 182, 212, 0.3)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Step cards */}
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={stepVariants}
            >
              {/* Step number circle */}
              <motion.div
                className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full
                  bg-gradient-to-br from-pink-500 to-purple-600
                  flex items-center justify-center
                  border-4 border-background
                  z-20"
                whileHover={{ scale: 1.1 }}
              >
                <span className="text-white font-bold font-mono text-xl">{step.number}</span>
              </motion.div>

              {/* Card */}
              <div className="pt-12 p-8 rounded-lg neon-border bg-card/50 backdrop-blur-sm
                border border-pink-500/20 hover:border-pink-500/50
                transition-all duration-300 h-full
                group hover:bg-card/80">
                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)`,
                  }}
                />

                {/* Icon */}
                <motion.div
                  className="relative mb-6 w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600
                    flex items-center justify-center text-white
                    group-hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  {step.icon}
                </motion.div>

                {/* Content */}
                <h3 className="relative text-xl font-bold font-mono text-white mb-3">
                  {step.title}
                </h3>
                <p className="relative text-gray-300 mb-4 leading-relaxed">
                  {step.description}
                </p>

                {/* Details list */}
                <ul className="relative space-y-2">
                  {step.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-pink-500 font-bold mt-1">→</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline info */}
        <motion.div
          className="mt-16 p-8 rounded-lg border border-cyan-500/30 bg-card/30 backdrop-blur-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p className="text-gray-300 mb-2">
            <span className="text-cyan-400 font-mono font-bold">First earnings</span> typically within 24 hours
          </p>
          <p className="text-sm text-gray-400">
            Your long-tail fans are ready to pay. OnlyMine just connects you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
