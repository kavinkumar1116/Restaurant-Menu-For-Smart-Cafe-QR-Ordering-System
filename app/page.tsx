'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import CategoryFilter from '@/components/CategoryFilter'
import FoodCard from '@/components/FoodCard'
import StickyCartButton from '@/components/StickyCartButton'
import RestaurantSidebar from '@/components/RestaurantSidebar'
import CartDrawer from '@/components/CartDrawer'
import { foods } from '@/data/foods'

function FoodCardSkeleton() {
  return (
    <div className="min-h-[27rem] overflow-hidden rounded-[1.75rem] border border-white bg-white p-3 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
      <div className="h-52 animate-pulse rounded-[1.35rem] bg-slate-100" />
      <div className="space-y-3 p-2 pt-5">
        <div className="h-5 w-2/3 animate-pulse rounded-full bg-slate-100" />
        <div className="h-4 w-full animate-pulse rounded-full bg-slate-100" />
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-slate-100" />
        <div className="flex items-end justify-between pt-16">
          <div className="h-8 w-24 animate-pulse rounded-full bg-slate-100" />
          <div className="h-12 w-36 animate-pulse rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 500)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      category === 'All' || food.category === category

    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#fff7ed_0,#f8fafc_32%,#ecfdf5_100%)] text-slate-950">
      <div className="mx-auto flex w-full max-w-[1600px] gap-6 p-4 lg:p-6">
        <RestaurantSidebar
          selected={category}
          setSelected={setCategory}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="min-w-0 flex-1 overflow-hidden rounded-[2rem] border border-white/70 bg-white/50 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <Navbar
            search={search}
            setSearch={setSearch}
            onCartClick={() => setIsCartOpen(true)}
            onMenuClick={() => setIsSidebarOpen(true)}
          />

          <section className="px-4 py-5 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-[1.75rem] bg-slate-950 p-5 text-white shadow-2xl shadow-slate-200 sm:p-7"
            >
              <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(16,185,129,0.45),transparent_42%,rgba(244,63,94,0.35))]" />
              <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.28em] text-emerald-200">
                    Today special
                  </p>
                  <h2 className="mt-2 max-w-2xl text-3xl font-black leading-tight sm:text-4xl">
                    Chef curated meals, ready in minutes
                  </h2>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {['4.8 Rated', '18 Min', 'Fresh'].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-black backdrop-blur"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <CategoryFilter
              selected={category}
              setSelected={setCategory}
            />

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">
                  {category}
                </p>
                <h2 className="mt-1 text-2xl font-black text-slate-950">
                  Popular Dishes
                </h2>
              </div>
              <p className="text-sm font-bold text-slate-500">
                {filteredFoods.length} items
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 pb-24 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 lg:pb-8">
              {isLoading
                ? Array.from({ length: 6 }).map((_, index) => (
                    <FoodCardSkeleton key={index} />
                  ))
                : filteredFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
            </div>

            {!isLoading && filteredFoods.length === 0 && (
              <div className="rounded-[1.5rem] border border-dashed border-slate-200 bg-white/70 p-10 text-center">
                <h3 className="text-xl font-black">No dishes found</h3>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  Try another search or category.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      <StickyCartButton onClick={() => setIsCartOpen(true)} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </main>
  )
}
