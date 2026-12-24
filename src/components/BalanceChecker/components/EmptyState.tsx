import { Card, CardContent } from '@/components/ui/card'
import { Search } from 'lucide-react'

export const EmptyState = () => {
  return (
    <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-xl">
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search className="w-8 h-8 text-slate-500" />
        </div>
        <h3 className="text-lg font-medium text-white mb-2">Ready to Check</h3>
        <p className="text-slate-400 mb-4">
          Enter a wallet address and select a network to see the balance results here.
        </p>
        <div className="text-sm text-cyan-400">
          ✅ 9 networks ready: Bitcoin, Ethereum, BNB Chain, Polygon, Avalanche, Solana, Cardano, Sui, and SafroChain!
        </div>
      </CardContent>
    </Card>
  )
}
