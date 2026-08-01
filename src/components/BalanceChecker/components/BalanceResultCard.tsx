import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DollarSign, ExternalLink, Copy } from 'lucide-react'
import type { BalanceResult } from '@/services/balance'
import type { Network } from '../config/networks'
import { formatNumber } from '../utils/formatters'
import { renderIcon } from '../utils/iconRenderer'

interface BalanceResultCardProps {
  balance: BalanceResult
  network: Network
  onOpenExplorer: () => void
  onCopyAddress: () => void
}

export const BalanceResultCard = ({
  balance,
  network,
  onOpenExplorer,
  onCopyAddress
}: BalanceResultCardProps) => {
  return (
    <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-400" />
          Balance Results
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Network Info */}
        <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
          {renderIcon(network.icon, network.iconColor)}
          <div>
            <div className="font-medium text-white">{balance.network}</div>
            <div className="text-sm text-slate-400">Network</div>
          </div>
        </div>

        {/* Balance Display */}
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Native Balance</div>
            <div className="text-2xl font-bold text-white">
              {formatNumber(balance.native)} {balance.symbol}
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">USD Value</div>
            <div className="text-2xl font-bold text-green-400">
              ${formatNumber(balance.usd)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenExplorer}
            className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View on Explorer
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onCopyAddress}
            className="border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
