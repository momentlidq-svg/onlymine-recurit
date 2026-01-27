import { motion } from 'framer-motion';

interface KOL {
  id: number;
  name: string;
  avatar: string; // Path to avatar image
}

const kols: KOL[] = [
  { id: 1, name: 'Luna', avatar: '/images/avatars/luna.jpg' },
  { id: 2, name: 'Kiko', avatar: '/images/avatars/kiko.jpg' },
  { id: 3, name: 'Sofia', avatar: '/images/avatars/sofia.jpg' },
  { id: 4, name: 'Mia', avatar: '/images/avatars/mia.jpg' },
  { id: 5, name: 'Jessica', avatar: '/images/avatars/jessica.jpg' },
  { id: 6, name: 'Emma', avatar: '/images/avatars/emma.jpg' },
  { id: 7, name: 'Victoria', avatar: '/images/avatars/victoria.jpg' },
  { id: 8, name: 'Sakura', avatar: '/images/avatars/sakura.jpg' },
  { id: 9, name: 'Nina', avatar: '/images/avatars/nina.jpg' },
  { id: 10, name: 'Amy', avatar: '/images/avatars/amy.jpg' },
  { id: 11, name: 'Tina', avatar: '/images/avatars/tina.jpg' },
  { id: 12, name: 'Zoe', avatar: '/images/avatars/zoe.jpg' },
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
            className="relative group"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-pink-500/50 cursor-pointer transition-all hover:border-pink-500 hover:shadow-[0_0_15px_rgba(236,72,153,0.6)]">
              <img
                src={kol.avatar}
                alt={kol.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to gradient if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.style.background = 'linear-gradient(135deg, #ec4899, #a855f7)';
                  target.parentElement!.style.display = 'flex';
                  target.parentElement!.style.alignItems = 'center';
                  target.parentElement!.style.justifyContent = 'center';
                  const span = document.createElement('span');
                  span.textContent = kol.name.charAt(0).toUpperCase();
                  span.className = 'text-xs font-bold text-white';
                  target.parentElement!.appendChild(span);
                }}
              />
            </div>
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {kol.name}
            </div>
          </motion.div>
        ))}
      </motion.div>
      <p className="text-xs text-gray-500">Join 300+ creators making real money</p>
    </div>
  );
}
