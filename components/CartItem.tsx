'use client'

import { useCartStore } from '@/store/cartStore'

interface CartLineItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

export default function CartItem({ item }: { item: CartLineItem }) {
  const increaseQty = useCartStore((state) => state.increaseQty)
  const decreaseQty = useCartStore((state) => state.decreaseQty)
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  )

  return (
    <div className="bg-slate-900 p-4 rounded-2xl flex justify-between items-center">
      <div>
        <h2 className="font-bold">{item.name}</h2>
        <p className="text-slate-400">₹{item.price}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => decreaseQty(item.id)}
          className="bg-slate-700 px-3 py-1 rounded"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => increaseQty(item.id)}
          className="bg-slate-700 px-3 py-1 rounded"
        >
          +
        </button>

        <button
          onClick={() => removeFromCart(item.id)}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
