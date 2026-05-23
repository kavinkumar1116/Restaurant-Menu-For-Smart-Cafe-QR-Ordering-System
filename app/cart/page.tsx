'use client'

import Link from 'next/link'
import CartItem from '@/components/CartItem'
import { useCartStore } from '@/store/cartStore'

export default function CartPage() {
  const cart = useCartStore((state) => state.cart)

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const gst = subtotal * 0.05
  const total = subtotal + gst

  return (
    <div className="p-5 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="bg-slate-900 mt-8 p-6 rounded-2xl">
        <div className="flex justify-between mb-3">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>GST (5%)</span>
          <span>₹{gst.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>

        <Link
          href="/checkout"
          className="block text-center mt-6 bg-amber-500 text-black py-4 rounded-xl font-bold"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  )
}