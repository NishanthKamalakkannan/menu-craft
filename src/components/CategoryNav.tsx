import { motion } from 'framer-motion';
import { UtensilsCrossed, ChefHat, Soup, Pizza, CakeSlice, Wine } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  UtensilsCrossed,
  ChefHat,
  Soup,
  Pizza,
  CakeSlice,
  Wine,
};

interface CategoryNavProps {
  categories: { id: string; name: string; icon: string }[];
  activeCategory: string;
  onSelect: (id: string) => void;
}

export function CategoryNav({ categories, activeCategory, onSelect }: CategoryNavProps) {
  return (
    <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1.5 py-3 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon];
            const isActive = activeCategory === cat.id;
            
            return (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect(cat.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-stone-800 text-white shadow-lg shadow-stone-800/20'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {Icon && <Icon size={16} />}
                {cat.name}
                {isActive && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-stone-800 rounded-xl -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
