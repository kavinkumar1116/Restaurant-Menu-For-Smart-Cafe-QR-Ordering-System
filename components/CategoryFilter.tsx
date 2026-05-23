'use client'

import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import {
  FaGlassMartiniAlt,
  FaIceCream,
  FaLayerGroup,
  FaPepperHot,
  FaPizzaSlice,
  FaUtensils,
} from 'react-icons/fa'

interface Props {
  selected: string
  setSelected: (value: string) => void
}

export const categories = [
  'All',
  'Starters',
  'Main Course',
  'Beverages',
  'Desserts',
  'Combo Meals',
]

export const categoryIcons: Record<string, ComponentType<{ className?: string }>> = {
  All: FaLayerGroup,
  Starters: FaPepperHot,
  'Main Course': FaPizzaSlice,
  Beverages: FaGlassMartiniAlt,
  Desserts: FaIceCream,
  'Combo Meals': FaUtensils,
}

export default function CategoryFilter({
  selected,
  setSelected,
}: Props) {
  return (
    <div className="flex gap-3 overflow-x-auto py-4 lg:hidden">
      {categories.map((category) => (
        <motion.button
          key={category}
          whileTap={{ scale: 0.96 }}
          onClick={() => setSelected(category)}
          className={`flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-bold transition ${
            selected === category
              ? 'border-emerald-500 bg-emerald-600 text-white shadow-lg shadow-emerald-200'
              : 'border-slate-200 bg-white text-slate-600 shadow-sm'
          }`}
        >
          {(() => {
            const Icon = categoryIcons[category]
            return <Icon className="h-3.5 w-3.5" />
          })()}
          {category}
        </motion.button>
      ))}
    </div>
  )
}
