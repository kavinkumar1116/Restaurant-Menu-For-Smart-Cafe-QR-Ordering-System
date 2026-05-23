'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { FaMinus, FaPlus, FaShoppingBag, FaStar } from 'react-icons/fa'
import { Food } from '@/types/food'
import { useCartStore } from '@/store/cartStore'

export default function FoodCard({ food }: { food: Food }) {
  const cart = useCartStore((state) => state.cart)
  const addToCart = useCartStore((state) => state.addToCart)
  const increaseQty = useCartStore((state) => state.increaseQty)
  const decreaseQty = useCartStore((state) => state.decreaseQty)
  const removeFromCart = useCartStore((state) => state.removeFromCart)

  const cartItem = cart.find((item) => item.id === food.id)
  const quantity = cartItem?.quantity ?? 0
  const rating = (4.4 + (food.id % 5) / 10).toFixed(1)

  return (
    <motion.div
      layout
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group flex h-full min-h-[27rem] flex-col overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition hover:shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
    >
      <div className="relative m-3 h-52 overflow-hidden rounded-[1.35rem] bg-slate-100">
        <Image
          src={food.image}
          alt={food.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/60 to-transparent" />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-emerald-700 shadow-sm backdrop-blur">
          {food.category}
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-black text-white backdrop-blur">
          <FaStar className="h-3 w-3 text-amber-300" />
          {rating}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-2">
        <div className="min-w-0">
          <h2 className="line-clamp-1 text-xl font-black text-slate-950">
            {food.name}
          </h2>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm font-medium leading-5 text-slate-500">
            {food.description}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">
              Price
            </p>
            <p className="text-2xl font-black text-slate-950">
              Rs {food.price}
            </p>
          </div>

          <div className="h-12 w-36">
            <AnimatePresence mode="wait" initial={false}>
              {quantity > 0 ? (
                <motion.div
                  key="quantity"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className="flex h-12 items-center justify-between rounded-full bg-emerald-600 p-1 text-white shadow-lg shadow-emerald-200"
                >
                  <button
                    onClick={() =>
                      quantity === 1
                        ? removeFromCart(food.id)
                        : decreaseQty(food.id)
                    }
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition hover:bg-white/25"
                    aria-label={`Decrease ${food.name}`}
                  >
                    <FaMinus className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-sm font-black">{quantity}</span>
                  <button
                    onClick={() => increaseQty(food.id)}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white text-emerald-700 transition hover:bg-emerald-50"
                    aria-label={`Increase ${food.name}`}
                  >
                    <FaPlus className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  key="add"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  onClick={() =>
                    addToCart({
                      id: food.id,
                      name: food.name,
                      price: food.price,
                      image: food.image,
                      quantity: 1,
                    })
                  }
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 text-sm font-black text-white shadow-lg shadow-slate-200 transition hover:bg-emerald-700"
                >
                  <FaShoppingBag className="h-4 w-4" />
                  Add
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
