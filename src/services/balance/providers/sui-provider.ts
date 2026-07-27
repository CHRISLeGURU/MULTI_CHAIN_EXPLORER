// Sui provider using official RPC endpoint

import { BaseBlockchainProvider } from './base-provider'

export class SuiProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const response = await fetch('https://fullnode.mainnet.sui.io:443', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'suix_getBalance',
        params: [address],
      }),
    })

    if (!response.ok) {
      throw new Error(`Sui API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.error) {
      throw new Error(data.error.message || 'Invalid Sui address')
    }

    return data.result.totalBalance
  }
}
