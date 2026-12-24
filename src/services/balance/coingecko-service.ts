// CoinGecko price service - centralized price fetching

interface PriceResponse {
  [key: string]: {
    usd: number
  }
}

export class CoinGeckoService {
  private static instance: CoinGeckoService
  private cache: Map<string, { price: number; timestamp: number }> = new Map()
  private readonly CACHE_DURATION = 60000 // 1 minute cache

  private constructor() {}

  static getInstance(): CoinGeckoService {
    if (!CoinGeckoService.instance) {
      CoinGeckoService.instance = new CoinGeckoService()
    }
    return CoinGeckoService.instance
  }

  async getPrice(coingeckoId: string): Promise<number> {
    // Check cache
    const cached = this.cache.get(coingeckoId)
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.price
    }

    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${coingeckoId}&vs_currencies=usd`
      )

      if (!response.ok) {
        console.warn(`CoinGecko API error for ${coingeckoId}: ${response.status}`)
        return 0
      }

      const data: PriceResponse = await response.json()
      const price = data[coingeckoId]?.usd || 0

      // Cache the result
      this.cache.set(coingeckoId, { price, timestamp: Date.now() })

      return price
    } catch (error) {
      console.error(`Failed to fetch price for ${coingeckoId}:`, error)
      return 0
    }
  }

  clearCache(): void {
    this.cache.clear()
  }
}

export const coinGeckoService = CoinGeckoService.getInstance()
