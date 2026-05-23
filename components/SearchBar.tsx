import { FaMicrophone, FaSearch } from 'react-icons/fa'

interface Props {
  value: string
  setValue: (value: string) => void
  className?: string
}

export default function SearchBar({ value, setValue, className = '' }: Props) {
  return (
    <label
      className={`flex h-12 items-center gap-3 rounded-full border border-white/70 bg-white/80 px-4 text-slate-900 shadow-sm shadow-slate-200/80 backdrop-blur-xl transition focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-100 ${className}`}
    >
      <FaSearch className="h-4 w-4 shrink-0 text-emerald-700" />
      <input
        type="text"
        placeholder="Search biryani, pizza, coffee..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-slate-400"
      />
      <FaMicrophone className="h-4 w-4 shrink-0 text-slate-400" />
    </label>
  )
}
