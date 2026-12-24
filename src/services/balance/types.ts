// Common types for balance service

export interface BalanceResult {
  native: string
  usd: string
  symbol: string
  network: string
}


export interface BlockchainConfig {
  id: string
  name: string
  symbol: string
  coingeckoId?: string
  denom?: string
  decimals: number
}

