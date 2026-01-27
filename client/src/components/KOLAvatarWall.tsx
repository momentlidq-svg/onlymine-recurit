import { motion } from 'framer-motion';

interface KOL {
  id: number;
  initials: string;
  color: string;
}

const kols: KOL[] = [
  { id: 1, initials: 'LO', color: 'from-pink-500 to-rose-500' },
  { id: 2, initials: 'KI', color: 'from-purple-500 to-pink-500' },
  { id: 3, initials: 'SX', color: 'from-cyan-500 to-blue-500' },
  { id: 4, initials: 'MI', color: 'from-yellow-500 to-orange-500' },
  { id: 5, initials: 'JK', color: 'from-green-500 to-cyan-500' },
  { id: 6, initials: 'ER', color: 'from-red-500 to-pink-500' },
  { id: 7, initials: 'VL', color: 'from-indigo-500 to-purple-500' },
  { id: 8, initials: 'SK', color: 'from-pink-500 to-purple-500' },
  { id: 9, initials: 'NB', color: 'from-blue-500 to-cyan-500' },
  { id: 10, initials: 'AM', color: 'from-orange-500 to-yellow-500' },
  { id: 11, initials: 'TC', color: 'from-purple-500 to-pink-500' },
  { id: 12, initials: 'ZW', color: 'from-cyan-500 to-green-500' },
];

export default function KOLAvatarWall() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400 font-mono">
        <span className="text-pink-400">300+</span> creators already earning
      </p>
      <motion.div
        className="grid grid-cols-6 gap-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {kols.map((kol) => (
          <motion.div
            key={kol.id}
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            className={`w-12 h-12 rounded-full bg-gradient-to-br ${kol.color} flex items-center justify-center border border-white/20 cursor-pointer transition-all hover:border-white/50`}
            title={`Creator ${kol.id}`}
          >
            <span className="text-xs font-bold text-white">{kol.initials}</span>
          </motion.div>
        ))}
      </motion.div>
      <p className="text-xs text-gray-500">Join 300+ creators making real money</p>
    </div>
  );
}
