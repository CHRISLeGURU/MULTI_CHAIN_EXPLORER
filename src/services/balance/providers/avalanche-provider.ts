// Avalanche provider using SnowTrace API

import { BaseBlockchainProvider } from './base-provider'

export class AvalancheProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    // Try without API key first
    let response = await fetch(
      `https://api.snowtrace.io/api?module=account&action=balance&address=${address}&tag=latest`
    )

    // If that fails, try with API key if available
    if (!response.ok) {
      const apiKey = import.meta.env.VITE_SNOWTRACE_API_KEY
      if (apiKey && apiKey !== 'YourSnowTraceApiKeyHere') {
        response = await fetch(
          `https://api.snowtrace.io/api?module=account&action=balance&address=${address}&tag=latest&apikey=${apiKey}`
        )
      }
    }

    if (!response.ok) {
      throw new Error(`Avalanche API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== '1') {
      if (data.message === 'NOTOK' && data.result?.includes('rate limit')) {
        throw new Error(
          'Rate limit exceeded. Please add VITE_SNOWTRACE_API_KEY to your .env.local file for higher limits.'
        )
      }
      throw new Error(data.message || 'Invalid Avalanche address or API error')
    }

    return data.result
  }
}
