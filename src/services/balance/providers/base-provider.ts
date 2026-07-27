// Base abstract class for blockchain providers

import { BalanceResult } from '../types'
import { BLOCKCHAIN_CONFIGS } from '../config'
import { coinGeckoService } from '../coingecko-service'

export abstract class BaseBlockchainProvider {
  protected readonly config: ReturnType<typeof BLOCKCHAIN_CONFIGS[keyof typeof BLOCKCHAIN_CONFIGS]>

  constructor(networkId: string) {
    const config = BLOCKCHAIN_CONFIGS[networkId]
    if (!config) {
      throw new Error(`Unknown network: ${networkId}`)
    }
    this.config = config
  }

  abstract fetchRawBalance(address: string): Promise<string>

  async getBalance(address: string): Promise<BalanceResult> {
    try {
      const rawBalance = await this.fetchRawBalance(address)
      const nativeBalance = this.convertToNative(rawBalance)
      const usdValue = await this.calculateUSD(nativeBalance)

      return {
        native: nativeBalance,
        usd: usdValue,
        symbol: this.config.symbol,
        network: this.config.name,
      }
    } catch (error) {
      console.error(`${this.config.name} balance fetch error:`, error)
      throw new Error(`Failed to fetch ${this.config.name} balance. Please check the address format.`)
    }
  }

  protected convertToNative(rawBalance: string): string {
    const balance = parseFloat(rawBalance)
    const divisor = Math.pow(10, this.config.decimals)
    return (balance / divisor).toFixed(6)
  }

  protected async calculateUSD(nativeBalance: string): Promise<string> {
    if (!this.config.coingeckoId) {
      return '0' // No USD conversion available
    }

    const price = await coinGeckoService.getPrice(this.config.coingeckoId)
    const usdValue = parseFloat(nativeBalance) * price
    return usdValue.toFixed(2)
  }
}
