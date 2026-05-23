'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaMinus,
  FaPlus,
  FaShoppingBag,
  FaTimes,
  FaTrash,
} from 'react-icons/fa'
import { useCartStore } from '@/store/cartStore'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const cart = useCartStore((state) => state.cart)
  const increaseQty = useCartStore((state) => state.increaseQty)
  const decreaseQty = useCartStore((state) => state.decreaseQty)
  const removeFromCart = useCartStore((state) => state.removeFromCart)

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )
  const gst = subtotal * 0.05
  const total = subtotal + gst
  const prepTime = totalItems ? Math.min(35, 12 + totalItems * 4) : 0

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            aria-label="Close cart"
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-hidden bg-white text-slate-950 shadow-2xl sm:rounded-l-[2rem]"
          >
            <div className="border-b border-slate-100 bg-gradient-to-br from-rose-50 to-emerald-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-700">
                    Your order
                  </p>
                  <h2 className="mt-1 text-2xl font-black">Cart Drawer</h2>
                </div>
                <button
                  onClick={onClose}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white text-slate-700 shadow-sm transition hover:text-rose-600"
                  aria-label="Close cart"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/80 p-3 shadow-sm">
                  <p className="text-lg font-black">{totalItems}</p>
                  <p className="text-xs font-bold text-slate-500">Items</p>
                </div>
                <div className="rounded-2xl bg-white/80 p-3 shadow-sm">
                  <p className="text-lg font-black">{prepTime || '--'}</p>
                  <p className="text-xs font-bold text-slate-500">Minutes</p>
                </div>
                <div className="rounded-2xl bg-white/80 p-3 shadow-sm">
                  <p className="text-lg font-black">5%</p>
                  <p className="text-xs font-bold text-slate-500">GST</p>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                      <FaShoppingBag className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 text-xl font-black">
                      Your cart is empty
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-500">
                      Add a dish and it will appear here instantly.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-slate-200">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-black">{item.name}</h3>
                          <p className="text-sm font-bold text-emerald-700">
                            Rs {item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="grid h-8 w-8 place-items-center rounded-full bg-white text-slate-400 transition hover:text-rose-600"
                          aria-label={`Remove ${item.name}`}
                        >
                          <FaTrash className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex h-9 items-center rounded-full bg-white p-1 shadow-sm">
                          <button
                            onClick={() =>
                              item.quantity === 1
                                ? removeFromCart(item.id)
                                : decreaseQty(item.id)
                            }
                            className="grid h-7 w-7 place-items-center rounded-full text-slate-700 transition hover:bg-slate-100"
                            aria-label={`Decrease ${item.name}`}
                          >
                            <FaMinus className="h-3 w-3" />
                          </button>
                          <span className="grid w-8 place-items-center text-sm font-black">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increaseQty(item.id)}
                            className="grid h-7 w-7 place-items-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700"
                            aria-label={`Increase ${item.name}`}
                          >
                            <FaPlus className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="font-black">
                          Rs {item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="border-t border-slate-100 bg-white p-5 shadow-[0_-12px_35px_rgba(15,23,42,0.08)]">
              <div className="space-y-2 text-sm font-bold text-slate-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-950">Rs {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST / Tax</span>
                  <span className="text-slate-950">Rs {gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-lg text-slate-950">
                  <span>Total</span>
                  <span>Rs {total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-[0.8fr_1.2fr] gap-3">
                <button
                  onClick={onClose}
                  className="rounded-2xl border border-slate-200 py-3 text-sm font-black text-slate-700 transition hover:border-emerald-200 hover:text-emerald-700"
                >
                  Add More
                </button>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className={`rounded-2xl py-3 text-center text-sm font-black transition ${
                    cart.length
                      ? 'bg-slate-950 text-white shadow-xl shadow-slate-200 hover:bg-emerald-700'
                      : 'pointer-events-none bg-slate-200 text-slate-400'
                  }`}
                >
                  Checkout
                </Link>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
