import { motion } from 'framer-motion';

interface KOL {
  id: number;
  name: string;
  avatar: string;
  isActive?: boolean; // For pulse animation
}

const kols: KOL[] = [
  { id: 1, name: 'Luna', avatar: '/images/avatars/luna.jpg', isActive: true },
  { id: 2, name: 'Kiko', avatar: '/images/avatars/kiko.jpg', isActive: true },
  { id: 3, name: 'Sofia', avatar: '/images/avatars/sofia.jpg' },
  { id: 4, name: 'Mia', avatar: '/images/avatars/mia.jpg', isActive: true },
  { id: 5, name: 'Jessica', avatar: '/images/avatars/jessica.jpg' },
  { id: 6, name: 'Emma', avatar: '/images/avatars/emma.jpg' },
  { id: 7, name: 'Victoria', avatar: '/images/avatars/victoria.jpg', isActive: true },
  { id: 8, name: 'Sherry', avatar: '/images/avatars/sherry.jpg', isActive: true },
  { id: 9, name: 'Sakura', avatar: '/images/avatars/sakura.jpg' },
  { id: 10, name: 'Nina', avatar: '/images/avatars/nina.jpg', isActive: true },
  { id: 11, name: 'Amy', avatar: '/images/avatars/amy.jpg' },
  { id: 12, name: 'Tina', avatar: '/images/avatars/tina.jpg', isActive: true },
];

const pulseVariants = {
  pulse: {
    boxShadow: [
      '0 0 0 0 rgba(236, 72, 153, 0.7)',
      '0 0 0 10px rgba(236, 72, 153, 0)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function KOLAvatarWall() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-400 font-mono mb-2">
          <span className="text-pink-400 font-bold">300+</span> creators already earning
        </p>
        <p className="text-xs text-gray-500">Join the fastest-growing creator platform</p>
      </div>

      <motion.div
        className="grid grid-cols-6 gap-4 md:gap-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {kols.map((kol, index) => (
          <motion.div
            key={kol.id}
            variants={kol.isActive ? { ...itemVariants, ...pulseVariants } : itemVariants}
            className="relative group"
            animate={kol.isActive ? 'pulse' : 'visible'}
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg" />

            {/* Avatar container */}
            <motion.div
              whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
              className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-pink-500/60 cursor-pointer transition-all hover:border-pink-400 hover:shadow-[0_0_20px_rgba(236,72,153,0.8)] group"
            >
              <img
                src={kol.avatar}
                alt={kol.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.style.background = `linear-gradient(135deg, hsl(${index * 30}, 80%, 60%)}, hsl(${index * 30 + 60}, 80%, 50%))`;
                  target.parentElement!.style.display = 'flex';
                  target.parentElement!.style.alignItems = 'center';
                  target.parentElement!.style.justifyContent = 'center';
                  const span = document.createElement('span');
                  span.textContent = kol.name.charAt(0).toUpperCase();
                  span.className = 'text-sm font-bold text-white';
                  target.parentElement!.appendChild(span);
                }}
              />

              {/* Active indicator dot */}
              {kol.isActive && (
                <motion.div
                  className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border border-white"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.div>

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileHover={{ opacity: 1, y: -5 }}
              className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 border border-pink-500/30"
            >
              {kol.name}
              {kol.isActive && <span className="text-green-400 ml-1">● Live</span>}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <div className="pt-2">
        <p className="text-xs text-gray-500">
          <span className="text-pink-400">●</span> Live creators • Hover to see profile
        </p>
      </div>
    </div>
  );
}
