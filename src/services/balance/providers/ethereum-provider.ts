// Ethereum provider using Etherscan API

import { BaseBlockchainProvider } from './base-provider'

export class EthereumProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const apiKey = import.meta.env.VITE_ETHERSCAN_API_KEY

    if (!apiKey || apiKey === 'YourEtherscanApiKeyHere') {
      throw new Error(
        'Etherscan API key is required. Please add VITE_ETHERSCAN_API_KEY to your .env.local file.'
      )
    }

    const response = await fetch(
      `https://api.etherscan.io/v2/api?chainid=1&module=account&action=balance&address=${address}&tag=latest&apikey=${apiKey}`
    )

    if (!response.ok) {
      throw new Error(`Ethereum API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== '1') {
      if (data.message === 'NOTOK') {
        throw new Error('Invalid API key or rate limit exceeded. Please check your Etherscan API key.')
      }
      throw new Error(data.message || 'Invalid Ethereum address or API error')
    }

    return data.result
  }
}
