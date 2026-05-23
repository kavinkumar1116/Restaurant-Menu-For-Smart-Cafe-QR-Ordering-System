'use client'

import { motion } from 'framer-motion'
import { FaShoppingBag } from 'react-icons/fa'
import { useCartStore } from '@/store/cartStore'

interface StickyCartButtonProps {
  onClick: () => void
}

export default function StickyCartButton({ onClick }: StickyCartButtonProps) {
  const cart = useCartStore((state) => state.cart)

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  if (totalItems === 0) {
    return null
  }

  return (
    <motion.button
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="fixed bottom-4 left-4 right-4 z-30 flex h-16 items-center justify-between rounded-2xl bg-slate-950 px-5 text-white shadow-2xl shadow-slate-400/40 lg:hidden"
      aria-label="Open cart"
    >
      <span className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-white">
          <FaShoppingBag />
        </span>
        <span className="text-left">
          <span className="block text-sm font-black">{totalItems} items</span>
          <span className="block text-xs font-bold text-white/60">
            View cart
          </span>
        </span>
      </span>
      <span className="text-lg font-black">Rs {subtotal}</span>
    </motion.button>
  )
}
