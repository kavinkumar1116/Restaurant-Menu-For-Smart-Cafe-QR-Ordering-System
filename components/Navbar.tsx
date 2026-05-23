'use client'

import { motion } from 'framer-motion'
import {
  FaBars,
  FaBell,
  FaShoppingBag,
  FaUserCircle,
} from 'react-icons/fa'
import SearchBar from './SearchBar'
import { useCartStore } from '@/store/cartStore'

interface NavbarProps {
  search: string
  setSearch: (value: string) => void
  onCartClick: () => void
  onMenuClick: () => void
}

export default function Navbar({
  search,
  setSearch,
  onCartClick,
  onMenuClick,
}: NavbarProps) {
  const cart = useCartStore((state) => state.cart)
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-rose-50/80 px-4 py-3 backdrop-blur-2xl lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-emerald-200 hover:text-emerald-700 lg:hidden"
          aria-label="Open menu"
        >
          <FaBars />
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">
            Royal Restaurant
          </p>
          <h1 className="truncate text-xl font-black text-slate-950 sm:text-2xl">
            Hi, John
          </h1>
          <p className="hidden text-sm font-medium text-slate-500 sm:block">
            What would you like to order today?
          </p>
        </div>

        <SearchBar
          value={search}
          setValue={setSearch}
          className="hidden max-w-xl flex-[1.2] md:flex"
        />

        <button
          className="relative hidden h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-emerald-200 hover:text-emerald-700 sm:grid"
          aria-label="Notifications"
        >
          <FaBell />
          <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-rose-500" />
        </button>

        <button
          className="hidden h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-slate-800 shadow-sm transition hover:border-emerald-200 sm:flex"
          aria-label="Profile"
        >
          <FaUserCircle className="h-6 w-6 text-emerald-700" />
          <span className="hidden text-sm font-bold xl:block">John</span>
        </button>

        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={onCartClick}
          className="relative grid h-12 w-12 place-items-center rounded-full bg-slate-950 text-white shadow-xl shadow-slate-300 transition hover:bg-emerald-700"
          aria-label="Open cart"
        >
          <FaShoppingBag />
          {totalItems > 0 && (
            <span className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-rose-500 px-1.5 text-xs font-black text-white ring-4 ring-rose-50">
              {totalItems}
            </span>
          )}
        </motion.button>
      </div>

      <SearchBar
        value={search}
        setValue={setSearch}
        className="mt-3 md:hidden"
      />
    </header>
  )
}
