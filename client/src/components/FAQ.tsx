import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * FAQ Component
 * Design: Cyberpunk Minimalism
 * - Accordion-style FAQ with smooth animations
 * - Neon borders and hover effects
 */

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Is it safe? Will my data be protected?',
    answer:
      'Yes, absolutely. We use enterprise-grade encryption and privacy protocols. Your photos are stored securely and never shared without your explicit consent. Your AI handles all interactions, so your personal information stays private.',
  },
  {
    question: 'Do I own my IP? Can I delete my clone anytime?',
    answer:
      'Yes, you retain full ownership of your intellectual property and likeness. You can delete your AI clone at any time, and all associated data will be permanently removed from our servers.',
  },
  {
    question: 'How much can I actually earn?',
    answer:
      'Earnings vary based on your follower count and engagement. Our calculator shows potential earnings based on a 2% conversion rate and $30 average lifetime value. Top creators earn $3,000-$10,000+ monthly.',
  },
  {
    question: 'What if I want to change my AI personality?',
    answer:
      'You can update your AI personality, interests, and communication style anytime from your dashboard. Changes take effect immediately, and your earnings continue uninterrupted.',
  },
  {
    question: 'Is this legal? What about regulations?',
    answer:
      'OnlyMine operates in compliance with all applicable laws and regulations. We handle age verification, content moderation, and payment processing. You maintain control over your content and can set boundaries.',
  },
  {
    question: 'How do I get paid?',
    answer:
      'We pay out monthly via bank transfer, PayPal, or crypto. Minimum payout is $50. You can track all earnings in real-time from your dashboard.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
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
    <section className="relative py-20 lg:py-32 bg-background grid-bg overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 right-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 70%)',
          }}
          animate={{ x: [0, -30, 0] }}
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
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Everything you need to know about OnlyMine</p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          className="max-w-3xl mx-auto space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="rounded-lg border border-pink-500/20 bg-card/50 backdrop-blur-sm
                hover:border-pink-500/50 transition-all duration-300 overflow-hidden"
              variants={itemVariants}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/80 transition-colors duration-200"
              >
                <h3 className="text-left font-mono font-bold text-white text-lg">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4"
                >
                  <ChevronDown className="w-5 h-5 text-pink-500" />
                </motion.div>
              </button>

              {/* Answer */}
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 py-4 border-t border-pink-500/10 bg-card/30">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          className="mt-16 p-8 rounded-lg border border-purple-500/30 bg-card/30 backdrop-blur-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p className="text-white mb-4">Still have questions? We are here to help!</p>
          <a
            href="mailto:support@onlymine.ai"
            className="inline-block px-6 py-2 font-mono font-bold text-pink-500 border border-pink-500/50
              rounded-lg hover:bg-pink-500/10 transition-all duration-300"
          >
            Contact Support
          </a>
        </motion.div>
      </div>
    </section>
  );
}
