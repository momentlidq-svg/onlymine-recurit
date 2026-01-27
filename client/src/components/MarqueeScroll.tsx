import { useEffect, useRef } from 'react';
import { Users, TrendingUp, Award, Heart } from 'lucide-react';

interface MarqueeItem {
  id: number;
  type: 'join' | 'earn' | 'milestone' | 'favorite';
  text: string;
  icon: React.ReactNode;
}

const marqueeItems: MarqueeItem[] = [
  { id: 1, type: 'join', text: '@Luna partnered from IG', icon: <Users className="w-4 h-4" /> },
  { id: 2, type: 'earn', text: 'Private drop +$50', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 3, type: 'milestone', text: 'Trusted by 400+ creators', icon: <Award className="w-4 h-4" /> },
  { id: 4, type: 'join', text: '@Vivi joined', icon: <Users className="w-4 h-4" /> },
  { id: 5, type: 'earn', text: '@Momo payout +$30', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 6, type: 'milestone', text: '@SooYeon VIP com', icon: <Heart className="w-4 h-4" /> },
];

const getIconColor = (type: string) => {
  switch (type) {
    case 'join':
      return 'text-blue-400';
    case 'earn':
      return 'text-green-400';
    case 'milestone':
      return 'text-yellow-400';
    case 'favorite':
      return 'text-pink-400';
    default:
      return 'text-gray-400';
  }
};

export default function MarqueeScroll() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    // Clone items for infinite scroll
    const items = marquee.querySelectorAll('.marquee-item');
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      marquee.appendChild(clone);
    });
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-background via-background/80 to-background py-3 border-y border-pink-500/20">
      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Marquee container */}
      <div
        ref={marqueeRef}
        className="flex gap-8 animate-marquee"
        style={{
          animation: 'marquee 40s linear infinite',
        }}
      >
        {marqueeItems.map((item) => (
          <div
            key={item.id}
            className="marquee-item flex items-center gap-2 whitespace-nowrap flex-shrink-0 px-4"
          >
            <div className={`flex-shrink-0 ${getIconColor(item.type)}`}>
              {item.icon}
            </div>
            <span className="text-sm text-gray-300 font-mono">{item.text}</span>
          </div>
        ))}
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
