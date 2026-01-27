import { motion } from 'framer-motion';
import { useState } from 'react';
import { Slider } from '@/components/ui/slider';

/**
 * RevenueCalculator Component
 * Design: Cyberpunk Minimalism
 * - Interactive slider for follower count
 * - Real-time earnings calculation
 * - Neon glowing display
 * Logic: (Followers * 0.02 conversion * $30 LTV)
 */

export default function RevenueCalculator() {
  const [followers, setFollowers] = useState(50000);

  // Calculate potential monthly earnings
  // Formula: followers * 0.02 (2% conversion) * $30 (lifetime value)
  const monthlyEarnings = Math.round(followers * 0.02 * 30);
  const yearlyEarnings = monthlyEarnings * 12;

  const handleSliderChange = (value: number[]) => {
    setFollowers(value[0]);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  const formatFollowers = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background grid-bg overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.2, 1] }}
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
            What Could You{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Be Earning?
            </span>
          </h2>
          <p className="text-gray-400 text-lg">See your potential monthly revenue from mid-tier fans</p>
        </motion.div>

        {/* Calculator */}
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="relative p-8 lg:p-12 rounded-lg neon-border bg-card/50 backdrop-blur-sm border border-pink-500/30">
            <div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                boxShadow: 'inset 0 0 30px rgba(236, 72, 153, 0.1)',
              }}
            />

            <div className="relative space-y-8">
              {/* Slider section */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-white font-mono font-bold text-lg">Your Followers</label>
                  <motion.span
                    className="text-pink-500 font-mono text-2xl font-bold"
                    key={followers}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {formatFollowers(followers)}
                  </motion.span>
                </div>

                {/* Custom slider */}
                <div className="space-y-4">
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    step="10000"
                    value={followers}
                    onChange={(e) => handleSliderChange([Number(e.target.value)])}
                    className="w-full h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg appearance-none cursor-pointer
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6
                      [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:cursor-pointer
                      [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(236,72,153,0.5)]
                      [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full
                      [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0
                      [&::-moz-range-thumb]:shadow-[0_0_10px_rgba(236,72,153,0.5)]"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-mono">
                    <span>10K</span>
                    <span>500K</span>
                    <span>1M</span>
                  </div>
                </div>
              </div>

              {/* Earnings display */}
              <div className="space-y-4 pt-4 border-t border-pink-500/20">
                <div>
                  <p className="text-gray-400 text-sm font-mono uppercase tracking-wider mb-2">Potential Monthly Earnings</p>
                  <motion.h3
                    className="text-4xl lg:text-5xl font-bold font-mono bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
                    key={monthlyEarnings}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {formatNumber(monthlyEarnings)}
                  </motion.h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-card/50 border border-purple-500/20">
                    <p className="text-gray-400 text-xs font-mono uppercase tracking-wider mb-1">Yearly Potential</p>
                    <p className="text-2xl font-bold font-mono text-purple-400">{formatNumber(yearlyEarnings)}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card/50 border border-cyan-500/20">
                    <p className="text-gray-400 text-xs font-mono uppercase tracking-wider mb-1">Conversion Rate</p>
                    <p className="text-2xl font-bold font-mono text-cyan-400">2%</p>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <p className="text-xs text-gray-500 text-center pt-4 border-t border-pink-500/20">
                *Based on 2% conversion rate and $30 average lifetime value per fan. Actual earnings may vary.
              </p>
            </div>
          </div>

          {/* CTA */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <button
              className="px-8 py-4 font-mono font-bold text-white uppercase tracking-wider text-lg
                bg-gradient-to-r from-pink-500 to-purple-600 
                border border-pink-400/50
                rounded-lg
                transition-all duration-300 ease-out
                hover:shadow-[0_0_30px_rgba(236,72,153,0.6),inset_0_0_10px_rgba(255,255,255,0.2)]
                hover:scale-105
                active:scale-95"
            >
              Start Earning Today
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
