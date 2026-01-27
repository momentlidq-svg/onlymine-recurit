import { motion } from 'framer-motion';
import { Lock, MessageCircle, Gift, Zap } from 'lucide-react';

interface InteractionType {
  icon: React.ReactNode;
  title: string;
  description: string;
  price: string;
  gradient: string;
}

const interactionTypes: InteractionType[] = [
  {
    icon: <Lock className="w-8 h-8" />,
    title: 'Paid Unlocks',
    description: 'Exclusive photos, videos, or content tiers. Fans pay to unlock deeper access.',
    price: '$5-$50',
    gradient: 'from-pink-500 to-pink-600',
  },
  {
    icon: <MessageCircle className="w-8 h-8" />,
    title: 'Private Chats',
    description: 'One-on-one conversations. Fans pay for your undivided attention and personalized interaction.',
    price: '$10-$30/mo',
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    icon: <Gift className="w-8 h-8" />,
    title: 'Custom Requests',
    description: 'Fans request custom content, shoutouts, or personalized experiences. You set the price.',
    price: '$20-$100+',
    gradient: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Subscriber Tiers',
    description: 'Monthly subscriptions for ongoing access. Build recurring revenue from loyal fans.',
    price: '$5-$50/mo',
    gradient: 'from-yellow-500 to-yellow-600',
  },
];

export default function FanInteraction() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold font-mono text-white mb-4">
            How Fans{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Play
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Multiple ways for fans to engage and pay. You choose what works for your brand.
          </p>
        </motion.div>

        {/* Interaction Types Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {interactionTypes.map((interaction, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`group relative p-6 rounded-lg border border-${interaction.gradient.split('-')[1]}-500/30 bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-all duration-300`}
              whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.2)' }}
            >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 rounded-lg bg-gradient-to-br ${interaction.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              {/* Content */}
              <div className="relative">
                <div className={`inline-block p-3 rounded-lg bg-gradient-to-br ${interaction.gradient} mb-4`}>
                  <div className="text-white">{interaction.icon}</div>
                </div>

                <h3 className="text-xl font-bold font-mono text-white mb-2">{interaction.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{interaction.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-xs font-mono text-gray-500">Typical Range</span>
                  <span className={`font-mono font-bold bg-gradient-to-r ${interaction.gradient} bg-clip-text text-transparent`}>
                    {interaction.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p className="text-gray-300 mb-6">
            <span className="text-pink-400 font-mono font-bold">💰 Fans spend an average of $15-$50/month</span> when they have options
          </p>
          <button
            className="group relative px-8 py-4 font-mono font-bold text-white uppercase tracking-wider text-lg
              bg-gradient-to-r from-pink-500 to-purple-600 
              border border-pink-400/50
              rounded-lg
              transition-all duration-300 ease-out
              hover:shadow-[0_0_30px_rgba(236,72,153,0.6),inset_0_0_10px_rgba(255,255,255,0.2)]
              hover:scale-105
              active:scale-95
              flex items-center gap-2 mx-auto"
          >
            See Your Earning Potential
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
