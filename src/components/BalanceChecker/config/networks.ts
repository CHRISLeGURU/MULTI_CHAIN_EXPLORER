export type IconType = 'circle' | 'hexagon' | 'triangle' | 'bitcoin'

export interface Network {
  id: string
  name: string
  symbol: string
  color: string
  icon: IconType
  iconColor: string
  placeholder: string
  explorerUrl: string
}

export const NETWORKS: Network[] = [
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    color: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
    icon: 'circle',
    iconColor: 'bg-blue-500',
    placeholder: '0x742d35Cc6634C0532925a3b8D4C9db96DfbB8b2e',
    explorerUrl: 'https://etherscan.io/address/'
  },
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    color: 'border-orange-500/50 bg-orange-500/10 text-orange-400',
    icon: 'bitcoin',
    iconColor: 'bg-orange-500',
    placeholder: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    explorerUrl: 'https://blockstream.info/address/'
  },
  {
    id: 'bnb-chain',
    name: 'BNB Chain',
    symbol: 'BNB',
    color: 'border-yellow-500/50 bg-yellow-500/10 text-yellow-400',
    icon: 'circle',
    iconColor: 'bg-yellow-500',
    placeholder: '0x742d35Cc6634C0532925a3b8D4C9db96DfbB8b2e',
    explorerUrl: 'https://bscscan.com/address/'
  },
  {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'MATIC',
    color: 'border-purple-600/50 bg-purple-600/10 text-purple-400',
    icon: 'hexagon',
    iconColor: 'bg-purple-600',
    placeholder: '0x742d35Cc6634C0532925a3b8D4C9db96DfbB8b2e',
    explorerUrl: 'https://polygonscan.com/address/'
  },
  {
    id: 'avalanche',
    name: 'Avalanche',
    symbol: 'AVAX',
    color: 'border-red-500/50 bg-red-500/10 text-red-400',
    icon: 'triangle',
    iconColor: 'bg-red-500',
    placeholder: '0x742d35Cc6634C0532925a3b8D4C9db96DfbB8b2e',
    explorerUrl: 'https://snowtrace.io/address/'
  },
  {
    id: 'safrochain',
    name: 'SafroChain',
    symbol: 'SAF',
    color: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
    icon: 'circle',
    iconColor: 'bg-blue-500',
    placeholder: 'addr_safro1234gyhevx9jgaxzru2l3tsfl0dm65pfcg9hwc5',
    explorerUrl: 'https://explorer.safrochain.network/address/'
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    color: 'border-purple-500/50 bg-purple-500/10 text-purple-400',
    icon: 'circle',
    iconColor: 'bg-purple-500',
    placeholder: '7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj',
    explorerUrl: 'https://solscan.io/account/'
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    color: 'border-blue-600/50 bg-blue-600/10 text-blue-300',
    icon: 'circle',
    iconColor: 'bg-blue-600',
    placeholder: 'addr1qx2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3jcu5d8ps7zex2k2xt3uqxgjqnnj0vs2qd4a',
    explorerUrl: 'https://cardanoscan.io/address/'
  },
  {
    id: 'sui',
    name: 'Sui',
    symbol: 'SUI',
    color: 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400',
    icon: 'circle',
    iconColor: 'bg-cyan-500',
    placeholder: '0x2d178b9704706393d2630fe6cf9415c2c50b181e9e3c7a977237bb2929f82d9c',
    explorerUrl: 'https://suiexplorer.com/address/'
  },
  {
    id: 'algorand',
    name: 'Algorand',
    symbol: 'ALGO',
    color: 'border-gray-500/50 bg-gray-500/10 text-gray-400',
    icon: 'circle',
    iconColor: 'bg-gray-500',
    placeholder: 'ALGORANDMAINNETADDRESSEXAMPLEHERE234567890ABCDEFGHIJK',
    explorerUrl: 'https://algoexplorer.io/address/'
  },
  {
    id: 'polkadot',
    name: 'Polkadot',
    symbol: 'DOT',
    color: 'border-pink-500/50 bg-pink-500/10 text-pink-400',
    icon: 'circle',
    iconColor: 'bg-pink-500',
    placeholder: '1FRMM8PEiWXYax7rpS6X4XZX1aAAxSWx1CrKTyrVYhV24fg',
    explorerUrl: 'https://polkadot.subscan.io/account/'
  },
  {
    id: 'sonic',
    name: 'Sonic',
    symbol: 'S',
    color: 'border-purple-500/50 bg-purple-500/10 text-purple-400',
    icon: 'circle',
    iconColor: 'bg-purple-500',
    placeholder: '0x...',
    explorerUrl: 'https://explorer.sonic.network/address/'
  }
]

export const SUPPORTED_NETWORKS = [
  'bitcoin',
  'ethereum',
  'cardano',
  'sui',
  'solana',
  'bnb-chain',
  'polygon',
  'avalanche',
  'safrochain'
]
