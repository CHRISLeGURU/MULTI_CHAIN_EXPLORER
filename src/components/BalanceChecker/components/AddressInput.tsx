import { motion } from 'framer-motion'
import { Copy, AlertCircle } from 'lucide-react'

interface AddressInputProps {
  value: string
  placeholder: string
  validationError: string
  onChange: (value: string) => void
  onCopy: () => void
}

export const AddressInput = ({
  value,
  placeholder,
  validationError,
  onChange,
  onCopy
}: AddressInputProps) => {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-3">
        Wallet Address
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none transition-colors ${
            validationError 
              ? 'border-red-500/50 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50' 
              : 'border-slate-700/50 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50'
          }`}
        />
        {value && (
          <button
            onClick={onCopy}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <Copy className="w-4 h-4" />
          </button>
        )}
      </div>
      {validationError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mt-2 text-red-400 text-sm"
        >
          <AlertCircle className="w-4 h-4" />
          {validationError}
        </motion.div>
      )}
    </div>
  )
}
