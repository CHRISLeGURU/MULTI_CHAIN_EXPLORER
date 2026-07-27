// Solana provider using Helius RPC endpoint

import { BaseBlockchainProvider } from './base-provider'

export class SolanaProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const apiKey = import.meta.env.VITE_HELIUS_API_KEY

    if (!apiKey || apiKey === 'YourHeliusApiKeyHere') {
      throw new Error(
        'Helius API key is required. Please add VITE_HELIUS_API_KEY to your .env.local file.'
      )
    }

    const rpcUrl = `https://rpc.helius.xyz/?api-key=${apiKey}`

    const response = await fetch(rpcUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'getBalance',
        params: [address],
      }),
    })

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('Invalid Helius API key or access denied. Please check your API key.')
      }
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.')
      }
      throw new Error(`Solana API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.error) {
      if (data.error.code === -32602) {
        throw new Error('Invalid Solana address format')
      }
      throw new Error(data.error.message || 'Invalid Solana address')
    }

    return data.result.value.toString()
  }
}
