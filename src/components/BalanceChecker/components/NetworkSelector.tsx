import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { Network } from '../config/networks'
import { SUPPORTED_NETWORKS } from '../config/networks'
import { renderIcon } from '../utils/iconRenderer'

interface NetworkSelectorProps {
  selectedNetwork: Network
  networks: Network[]
  isExpanded: boolean
  onToggle: () => void
  onSelect: (network: Network) => void
}

export const NetworkSelector = ({
  selectedNetwork,
  networks,
  isExpanded,
  onToggle,
  onSelect
}: NetworkSelectorProps) => {
  return (
    <div className="space-y-2">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onToggle}
        className={`w-full p-4 rounded-lg border transition-all duration-200 flex items-center justify-between ${selectedNetwork.color}`}
      >
        <div className="flex items-center gap-3">
          {renderIcon(selectedNetwork.icon, selectedNetwork.iconColor)}
          <span className="font-medium">{selectedNetwork.name}</span>
          <span className="text-sm opacity-70">({selectedNetwork.symbol})</span>
          {SUPPORTED_NETWORKS.includes(selectedNetwork.id) && (
            <CheckCircle className="w-4 h-4 text-green-400" />
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </motion.button>

      <motion.div
        initial={false}
        animate={{
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="space-y-2 pt-2 max-h-80 overflow-y-auto custom-scrollbar">
          {networks.filter(network => network.id !== selectedNetwork.id).map((network) => (
            <motion.button
              key={network.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(network)}
              className="w-full p-3 rounded-lg border border-slate-700/50 bg-slate-800/30 text-slate-400 hover:border-slate-600/50 transition-all duration-200 flex items-center gap-3"
            >
              {renderIcon(network.icon, network.iconColor)}
              <span className="font-medium">{network.name}</span>
              <span className="text-sm opacity-70">({network.symbol})</span>
              {!SUPPORTED_NETWORKS.includes(network.id) && (
                <Badge variant="outline" className="ml-auto text-xs border-yellow-500/50 text-yellow-400">
                  Coming Soon
                </Badge>
              )}
              {SUPPORTED_NETWORKS.includes(network.id) && (
                <CheckCircle className="w-4 h-4 text-green-400 ml-auto" />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
