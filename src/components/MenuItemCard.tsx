import { motion } from 'framer-motion';
import { Plus, Star, Flame } from 'lucide-react';
import type { MenuItem } from '../data/menu';
import { DietaryBadgeGroup } from './DietaryBadge';

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  index: number;
}

export function MenuItemCard({ item, onAdd, index }: MenuItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        
        {/* Popular badge */}
        {item.popular && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="absolute top-3 left-3 flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg"
          >
            <Star size={12} fill="currentColor" />
            Popular
          </motion.div>
        )}

        {/* Spicy indicator */}
        {item.dietary.includes('spicy') && (
          <div className="absolute top-3 right-3 bg-red-500 text-white p-1.5 rounded-full shadow-lg">
            <Flame size={14} />
          </div>
        )}

        {/* Price overlay */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm text-stone-800 font-bold text-lg px-3 py-1 rounded-full shadow-md">
          ${item.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-bold text-stone-800 text-base leading-tight">{item.name}</h3>
        </div>

        <p className="text-stone-500 text-sm leading-relaxed mb-3 line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <DietaryBadgeGroup tags={item.dietary} />
          
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onAdd(item)}
            className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-white text-sm font-semibold px-3.5 py-2 rounded-xl transition-colors shadow-md"
          >
            <Plus size={16} />
            Add
          </motion.button>
        </div>

        {item.calories && (
          <p className="text-stone-400 text-xs mt-2">{item.calories} cal</p>
        )}
      </div>
    </motion.div>
  );
}
