import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';

export default function ValuationCheck() {
  const [followers, setFollowers] = useState<string>('');
  const [showResult, setShowResult] = useState(false);

  const calculateEarnings = (followerCount: number): number => {
    // Conservative estimate: 2% conversion rate, $30 LTV
    return Math.floor(followerCount * 0.02 * 30);
  };

  const earnings = followers ? calculateEarnings(parseInt(followers)) : 0;

  const handleCheck = () => {
    if (followers && parseInt(followers) > 0) {
      setShowResult(true);
    }
  };

  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden">
      <div className="container">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold font-mono text-white mb-4">
              Check Your{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Earning Potential
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              See how much you could be making from your mid-tier fans
            </p>
          </div>

          {/* Input Section */}
          <motion.div
            className="p-8 rounded-lg border border-pink-500/30 bg-card/40 backdrop-blur-sm"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="space-y-6">
              {/* Input Field */}
              <div>
                <label className="block text-sm font-mono text-gray-400 mb-3">
                  Your follower count
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={followers}
                    onChange={(e) => {
                      setFollowers(e.target.value);
                      setShowResult(false);
                    }}
                    placeholder="e.g., 50000"
                    className="w-full px-4 py-3 bg-white/5 border border-pink-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500/50 transition-all"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                    followers
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Enter your Instagram, TikTok, or other platform follower count
                </p>
              </div>

              {/* Check Button */}
              <button
                onClick={handleCheck}
                disabled={!followers || parseInt(followers) <= 0}
                className="w-full px-6 py-3 font-mono font-bold text-white uppercase tracking-wider
                  bg-gradient-to-r from-pink-500 to-purple-600 
                  border border-pink-400/50
                  rounded-lg
                  transition-all duration-300 ease-out
                  hover:shadow-[0_0_30px_rgba(236,72,153,0.6),inset_0_0_10px_rgba(255,255,255,0.2)]
                  hover:scale-105
                  active:scale-95
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                  flex items-center justify-center gap-2"
              >
                Check My Potential
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Result */}
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="p-6 rounded-lg bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/30"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    <p className="text-sm text-gray-400">Potential monthly earnings</p>
                  </div>
                  <p className="text-4xl font-bold font-mono text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text">
                    ${earnings.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-3">
                    Based on conservative 2% conversion rate and $30 average lifetime value per fan.
                    Real creators are earning more.
                  </p>
                </motion.div>
              )}

              {/* Info */}
              <div className="p-4 rounded-lg bg-white/5 border border-cyan-500/20">
                <p className="text-sm text-gray-300">
                  <span className="text-cyan-400 font-mono">💡 Tip:</span> Your actual earnings depend on fan engagement,
                  content type, and interaction options. Top creators earn 2-3x more.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true, margin: '-100px' }}
          >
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
              Start Earning Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
