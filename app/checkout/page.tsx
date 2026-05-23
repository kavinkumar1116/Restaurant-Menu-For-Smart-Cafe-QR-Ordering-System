'use client'

import { useState } from 'react'

export default function CheckoutPage() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [table, setTable] = useState('')

  const handleOrder = () => {
    alert('Order Successfully Placed!')
  }

  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6">
        Checkout
      </h1>

      <div className="space-y-5">
        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700"
        />

        <input
          type="text"
          placeholder="WhatsApp Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700"
        />

        <input
          type="text"
          placeholder="Table Number"
          value={table}
          onChange={(e) => setTable(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700"
        />

        <button
          onClick={handleOrder}
          className="w-full bg-amber-500 text-black py-4 rounded-xl font-bold"
        >
          Place Order
        </button>
      </div>
    </div>
  )
}