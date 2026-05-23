const orders = [
  {
    id: '#ORD1001',
    customer: 'Kavin',
    table: 'T5',
    total: 899,
    status: 'Preparing',
  },
]

export default function AdminPage() {
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6">
        Kitchen Dashboard
      </h1>

      <div className="grid gap-5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-slate-900 p-5 rounded-2xl"
          >
            <div className="flex justify-between">
              <div>
                <h2 className="font-bold text-xl">
                  {order.id}
                </h2>
                <p>{order.customer}</p>
                <p>Table: {order.table}</p>
              </div>

              <div>
                <p className="text-amber-400 font-bold">
                  ₹{order.total}
                </p>
                <span className="bg-green-500 px-3 py-1 rounded-full text-sm text-black">
                  {order.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}