import { BlockchainConfig } from './types'

export const BLOCKCHAIN_CONFIGS: Record<string, BlockchainConfig> = {
  bitcoin: {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    coingeckoId: 'bitcoin',
    decimals: 8, // satoshis to BTC
  },
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    coingeckoId: 'ethereum',
    decimals: 18, // Wei to ETH
  },
  cardano: {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    coingeckoId: 'cardano',
    decimals: 6, // Lovelace to ADA
  },
  sui: {
    id: 'sui',
    name: 'Sui',
    symbol: 'SUI',
    coingeckoId: 'sui',
    decimals: 9, // MIST to SUI
  },
  solana: {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    coingeckoId: 'solana',
    decimals: 9, // lamports to SOL
  },
  algorand: {
    id: 'algorand',
    name: 'Algorand',
    symbol: 'ALGO',
    coingeckoId: 'algorand',
    decimals: 6, // microAlgos to ALGO
  },
  'bnb-chain': {
    id: 'bnb-chain',
    name: 'BNB Chain',
    symbol: 'BNB',
    coingeckoId: 'binancecoin',
    decimals: 18, // Wei to BNB
  },
  polygon: {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'MATIC',
    coingeckoId: 'matic-network',
    decimals: 18, // Wei to MATIC
  },
  avalanche: {
    id: 'avalanche',
    name: 'Avalanche',
    symbol: 'AVAX',
    coingeckoId: 'avalanche-2',
    decimals: 18, // Wei to AVAX
  },
  safrochain: {
    id: 'safrochain',
    name: 'SafroChain',
    symbol: 'SAF',
    coingeckoId: undefined, // Not yet on CoinGecko
    denom: 'usaf',
    decimals: 6, // usaf to SAF
  },
}

export const SUPPORTED_NETWORKS = [
  'bitcoin',
  'ethereum',
  'cardano',
  'sui',
  'solana',
  'algorand',
  'bnb-chain',
  'polygon',
  'avalanche',
  'safrochain',
]
