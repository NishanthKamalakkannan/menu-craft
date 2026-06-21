import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Star } from 'lucide-react';

export function Header() {
  return (
    <header className="relative bg-stone-900 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-3"
            >
              <div className="flex items-center gap-1 bg-amber-500/20 text-amber-400 px-2.5 py-1 rounded-full text-xs font-bold">
                <Star size={12} fill="currentColor" />
                4.9
              </div>
              <span className="text-stone-400 text-sm">2,847 reviews</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Bella Cucina
            </h1>
            <p className="text-stone-400 text-base sm:text-lg max-w-md">
              Authentic Italian cuisine crafted with passion. Fresh ingredients, traditional recipes, unforgettable flavors.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-2 text-sm text-stone-400"
          >
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-stone-500" />
              <span>42 Via Roma, New York, NY 10012</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-stone-500" />
              <span>Open now · 11:00 AM – 10:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={15} className="text-stone-500" />
              <span>(212) 555-0147</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}
