// BNB Chain provider using BscScan API

import { BaseBlockchainProvider } from './base-provider'

export class BnbProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const apiKey = import.meta.env.VITE_BSCSCAN_API_KEY

    if (!apiKey || apiKey === 'YourBscScanApiKeyHere') {
      throw new Error(
        'BscScan API key is required. Please add VITE_BSCSCAN_API_KEY to your .env.local file.'
      )
    }

    const response = await fetch(
      `https://api.etherscan.io/v2/api?chainid=56&module=account&action=balance&address=${address}&tag=latest&apikey=${apiKey}`
    )

    if (!response.ok) {
      throw new Error(`BNB Chain API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== '1') {
      if (data.message === 'NOTOK') {
        throw new Error('Invalid API key or rate limit exceeded. Please check your BscScan API key.')
      }
      throw new Error(data.message || 'Invalid BNB Chain address or API error')
    }

    return data.result
  }
}
