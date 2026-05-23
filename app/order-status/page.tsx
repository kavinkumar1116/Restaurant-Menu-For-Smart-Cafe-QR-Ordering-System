export default function OrderStatusPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-5">
      <h1 className="text-4xl font-bold text-amber-400">
        Order Status
      </h1>

      <div className="mt-8 bg-slate-900 p-8 rounded-2xl max-w-md w-full">
        <p className="text-xl">Preparing Your Order 🍔</p>

        <div className="w-full bg-slate-700 rounded-full h-4 mt-6">
          <div className="bg-amber-500 h-4 rounded-full w-2/3"></div>
        </div>

        <p className="mt-5 text-slate-400">
          Estimated Time: 20 Minutes
        </p>
      </div>
    </div>
  )
}