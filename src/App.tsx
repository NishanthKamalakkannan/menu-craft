import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, SlidersHorizontal, X } from 'lucide-react';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { MenuItemCard } from './components/MenuItemCard';
import { OrderBuilder } from './components/OrderBuilder';
import { DietaryBadge } from './components/DietaryBadge';
import { categories, menuItems } from './data/menu';
import type { MenuItem, CartItem, DietaryTag } from './data/menu';

const allDietaryTags: DietaryTag[] = ['vegetarian', 'vegan', 'gluten-free', 'spicy', 'dairy-free', 'nut-free'];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('appetizers');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<DietaryTag[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const addToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsOrderOpen(true);
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleFilter = useCallback((tag: DietaryTag) => {
    setActiveFilters((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  const filteredItems = useMemo(() => {
    let items = menuItems;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (activeFilters.length > 0) {
      items = items.filter((item) =>
        activeFilters.every((filter) => item.dietary.includes(filter))
      );
    }

    return items;
  }, [searchQuery, activeFilters]);

  const itemsByCategory = useMemo(() => {
    if (searchQuery.trim() || activeFilters.length > 0) {
      return filteredItems;
    }
    return filteredItems.filter((item) => item.category === activeCategory);
  }, [filteredItems, activeCategory, searchQuery, activeFilters]);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const activeCategoryName = categories.find((c) => c.id === activeCategory)?.name || '';

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col lg:flex-row">
      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        {/* Search & Filters bar */}
        <div className="bg-white border-b border-stone-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search menu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-100 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-300 focus:border-transparent transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  showFilters || activeFilters.length > 0
                    ? 'bg-stone-800 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <SlidersHorizontal size={16} />
                <span className="hidden sm:inline">Filters</span>
                {activeFilters.length > 0 && (
                  <span className="bg-white/20 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {activeFilters.length}
                  </span>
                )}
              </button>

              {/* Mobile cart button */}
              <button
                onClick={() => setIsOrderOpen(true)}
                className="lg:hidden relative flex items-center gap-2 px-4 py-2.5 bg-stone-800 text-white rounded-xl text-sm font-semibold"
              >
                <ShoppingBag size={16} />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>

            {/* Filter tags */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-wrap gap-2 pt-3">
                    {allDietaryTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => toggleFilter(tag)}
                        className={`transition-all ${
                          activeFilters.includes(tag) ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        <DietaryBadge tag={tag} showLabel size="md" />
                      </button>
                    ))}
                    {activeFilters.length > 0 && (
                      <button
                        onClick={() => setActiveFilters([])}
                        className="text-xs text-stone-400 hover:text-stone-600 px-2 py-1"
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Category nav (only when not searching/filtering) */}
        {!searchQuery.trim() && activeFilters.length === 0 && (
          <CategoryNav
            categories={categories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        )}

        {/* Menu grid */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-stone-800">
              {searchQuery.trim() || activeFilters.length > 0
                ? `Search Results (${itemsByCategory.length})`
                : activeCategoryName}
            </h2>
            {(searchQuery.trim() || activeFilters.length > 0) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilters([]);
                }}
                className="text-sm text-stone-500 hover:text-stone-700"
              >
                Clear search
              </button>
            )}
          </div>

          {itemsByCategory.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-stone-400 text-lg">No items found</p>
              <p className="text-stone-400 text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 pb-8">
              <AnimatePresence mode="popLayout">
                {itemsByCategory.map((item, index) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onAdd={addToCart}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>

      {/* Order builder sidebar */}
      <OrderBuilder
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </div>
  );
}
