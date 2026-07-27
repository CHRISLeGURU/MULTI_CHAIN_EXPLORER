// Polygon provider using PolygonScan API

import { BaseBlockchainProvider } from './base-provider'

export class PolygonProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const apiKey = import.meta.env.VITE_POLYGONSCAN_API_KEY

    if (!apiKey || apiKey === 'YourPolygonScanApiKeyHere') {
      throw new Error(
        'PolygonScan API key is required. Please add VITE_POLYGONSCAN_API_KEY to your .env.local file.'
      )
    }

    const response = await fetch(
      `https://api.etherscan.io/v2/api?chainid=137&module=account&action=balance&address=${address}&tag=latest&apikey=${apiKey}`
    )

    if (!response.ok) {
      throw new Error(`Polygon API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== '1') {
      if (data.message === 'NOTOK') {
        throw new Error('Invalid API key or rate limit exceeded. Please check your PolygonScan API key.')
      }
      throw new Error(data.message || 'Invalid Polygon address or API error')
    }

    return data.result
  }
}
