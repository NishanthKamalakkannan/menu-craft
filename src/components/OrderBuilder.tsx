import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, X, Receipt, Clock, ChefHat } from 'lucide-react';
import type { CartItem } from '../data/menu';

interface OrderBuilderProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function OrderBuilder({
  cart,
  onUpdateQuantity,
  onRemove,
  onClear,
  isOpen,
  onClose,
}: OrderBuilderProps) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.0875;
  const total = subtotal + tax;
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Order panel */}
      <motion.aside
        className={`fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-50 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0 lg:static lg:w-96 lg:shadow-none lg:border-l lg:border-stone-200/60 transition-transform duration-300`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="bg-stone-800 text-white p-2 rounded-xl">
              <ShoppingBag size={20} />
            </div>
            <div>
              <h2 className="font-bold text-stone-800 text-lg">Your Order</h2>
              <p className="text-stone-400 text-sm">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-stone-100 rounded-xl transition-colors"
          >
            <X size={20} className="text-stone-500" />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          <AnimatePresence mode="popLayout">
            {cart.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-12"
              >
                <div className="bg-stone-100 p-5 rounded-full mb-4">
                  <ShoppingBag size={32} className="text-stone-400" />
                </div>
                <p className="text-stone-500 font-medium">Your order is empty</p>
                <p className="text-stone-400 text-sm mt-1">Add items from the menu to get started</p>
              </motion.div>
            ) : (
              cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-3 bg-stone-50 rounded-xl p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-stone-800 text-sm truncate">{item.name}</h4>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="text-stone-400 hover:text-red-500 transition-colors p-0.5 flex-shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-stone-500 text-xs mt-0.5">${item.price} each</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 bg-white rounded-lg border border-stone-200">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-stone-100 rounded-lg transition-colors"
                        >
                          <Minus size={13} className="text-stone-600" />
                        </button>
                        <span className="text-sm font-semibold text-stone-800 w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-stone-100 rounded-lg transition-colors"
                        >
                          <Plus size={13} className="text-stone-600" />
                        </button>
                      </div>
                      <span className="font-bold text-stone-800 text-sm">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-stone-100 px-6 py-5 space-y-4">
            {/* Order info */}
            <div className="flex items-center gap-4 text-xs text-stone-500">
              <div className="flex items-center gap-1.5">
                <Clock size={13} />
                <span>25-35 min</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ChefHat size={13} />
                <span>Freshly prepared</span>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Tax (8.75%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-800 font-bold text-base pt-2 border-t border-stone-100">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onClear}
                className="px-4 py-3 text-sm font-semibold text-stone-500 hover:text-stone-700 hover:bg-stone-100 rounded-xl transition-colors"
              >
                Clear
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-stone-800/20"
              >
                <Receipt size={18} />
                Place Order
              </motion.button>
            </div>
          </div>
        )}
      </motion.aside>
    </>
  );
}
