'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  FaChevronRight,
  FaClock,
  FaPhoneAlt,
  FaStar,
  FaTimes,
  FaWifi,
} from 'react-icons/fa'
import { categories, categoryIcons } from './CategoryFilter'

interface SidebarProps {
  selected: string
  setSelected: (value: string) => void
  isOpen: boolean
  onClose: () => void
}

function SidebarContent({
  selected,
  setSelected,
  onClose,
}: Pick<SidebarProps, 'selected' | 'setSelected' | 'onClose'>) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-none bg-gradient-to-b from-emerald-950 via-teal-950 to-slate-950 text-white shadow-2xl lg:rounded-[2rem]">
      <div className="relative overflow-hidden p-6">
        <div className="absolute inset-x-6 top-6 h-32 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="relative flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-2xl font-black text-emerald-800 shadow-xl shadow-black/20">
              R
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-200">
                Fine Dine
              </p>
              <h2 className="text-lg font-black">Royal Kitchen</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 lg:hidden"
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        <div className="relative mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold">@john_table_08</p>
              <p className="mt-1 flex items-center gap-2 text-xs text-emerald-100">
                <FaPhoneAlt className="h-3 w-3" />
                +91 98765 43210
              </p>
            </div>
            <span className="flex items-center gap-2 rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-emerald-950">
              <FaWifi className="h-3 w-3" />
              Online
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="flex items-center gap-1.5 text-amber-200">
                <FaStar />
                4.8 rating
              </p>
              <p className="mt-1 text-white/65">1.2k reviews</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="flex items-center gap-1.5 text-emerald-200">
                <FaClock />
                18 mins
              </p>
              <p className="mt-1 text-white/65">Avg prep</p>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-4 pb-6">
        <p className="px-3 text-xs font-black uppercase tracking-[0.25em] text-emerald-200/80">
          Categories
        </p>
        {categories.map((category) => {
          const Icon = categoryIcons[category]
          const isActive = selected === category

          return (
            <motion.button
              key={category}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSelected(category)
                onClose()
              }}
              className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-bold transition ${
                isActive
                  ? 'border-white/40 bg-white text-emerald-950 shadow-xl shadow-black/20'
                  : 'border-white/10 bg-white/5 text-emerald-50 hover:border-white/25 hover:bg-white/10'
              }`}
            >
              <span
                className={`grid h-9 w-9 place-items-center rounded-xl ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-white/10 text-emerald-100 group-hover:bg-white/15'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1">{category}</span>
              <FaChevronRight className="h-3 w-3 opacity-60" />
            </motion.button>
          )
        })}
      </nav>
    </div>
  )
}

export default function RestaurantSidebar({
  selected,
  setSelected,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-80 shrink-0 lg:block">
        <SidebarContent
          selected={selected}
          setSelected={setSelected}
          onClose={onClose}
        />
      </aside>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              aria-label="Close menu"
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative h-full w-[min(86vw,22rem)]"
            >
              <SidebarContent
                selected={selected}
                setSelected={setSelected}
                onClose={onClose}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
