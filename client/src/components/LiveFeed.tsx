import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FeedItem {
  id: number;
  type: 'join' | 'earn';
  name: string;
  amount?: string;
  time: string;
}

const feedItems: FeedItem[] = [
  { id: 1, type: 'join', name: '@Luna_Official', time: '2 min ago' },
  { id: 2, type: 'earn', name: '@Kiko', amount: '$450', time: '5 min ago' },
  { id: 3, type: 'join', name: '@SofiaX', time: '8 min ago' },
  { id: 4, type: 'earn', name: '@Mia', amount: '$2,100', time: '12 min ago' },
  { id: 5, type: 'join', name: '@JessicaK', time: '15 min ago' },
  { id: 6, type: 'earn', name: '@Emma_Rose', amount: '$890', time: '18 min ago' },
  { id: 7, type: 'join', name: '@VictoriaL', time: '22 min ago' },
  { id: 8, type: 'earn', name: '@Sakura', amount: '$3,240', time: '25 min ago' },
];

export default function LiveFeed() {
  const [visibleItems, setVisibleItems] = useState<FeedItem[]>([]);

  useEffect(() => {
    let index = 0;
    
    const interval = setInterval(() => {
      if (index < feedItems.length) {
        const newItem = feedItems[index];
        setVisibleItems((prev) => {
          const updated = [...prev, newItem];
          return updated.slice(-5);
        });
        index++;
      } else {
        index = 0;
        setVisibleItems([]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-3 max-h-96 overflow-hidden">
      {visibleItems && visibleItems.length > 0 ? (
        visibleItems.map((item) => {
          if (!item || !item.type) return null;
          return (
            <motion.div
              key={`${item.id}-${Math.random()}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-pink-500/20 backdrop-blur-sm"
            >
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-mono">
                  {item.type === 'join' ? (
                    <>
                      <span className="text-pink-400">{item.name}</span>
                      <span className="text-gray-400"> just joined</span>
                    </>
                  ) : (
                    <>
                      <span className="text-pink-400">{item.name}</span>
                      <span className="text-gray-400"> earned </span>
                      <span className="text-green-400 font-bold">{item.amount}</span>
                    </>
                  )}
                </p>
              </div>
              <span className="text-xs text-gray-500 flex-shrink-0">{item.time}</span>
            </motion.div>
          );
        })
      ) : (
        <div className="text-xs text-gray-500 text-center py-4">Live activity will appear here...</div>
      )}
    </div>
  );
}
