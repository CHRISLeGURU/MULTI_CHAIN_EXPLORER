import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Zap, Sparkles } from 'lucide-react'

export const DashboardMockup = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="relative"
    >
      <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <Badge variant="outline" className="border-cyan-500/50 text-cyan-400">
            <Sparkles className="w-3 h-3 mr-1" />
            Live
          </Badge>
        </div>

        {/* Portfolio Overview */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400">Total Portfolio Value</div>
          <div className="text-3xl font-bold text-white">$247,892.15</div>
          <div className="text-xs text-green-400 leading-relaxed max-w-xs">
            Enter a valid blockchain address and instantly get its balance, converted to USD using the CoinGecko API.
          </div>
        </div>

        {/* Network Cards */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          {[
            { name: 'Ethereum', balance: '$45,230', color: 'bg-blue-500' },
            { name: 'BNB Chain', balance: '$38,450', color: 'bg-yellow-500' },
            { name: 'Polygon', balance: '$32,100', color: 'bg-purple-500' },
            { name: 'Avalanche', balance: '$28,679', color: 'bg-red-500' },
          ].map((network, index) => (
            <motion.div
              key={network.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-3"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${network.color}`}></div>
                <span className="text-xs text-slate-400">{network.name}</span>
              </div>
              <div className="text-sm font-semibold text-white">{network.balance}</div>
            </motion.div>
          ))}
        </div>

        {/* Floating elements */}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-500/20 border border-cyan-500/50 rounded-full flex items-center justify-center"
        >
          <Zap className="w-4 h-4 text-cyan-400" />
        </motion.div>
      </div>
    </motion.div>
  )
}
