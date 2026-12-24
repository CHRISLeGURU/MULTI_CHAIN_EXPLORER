// Cardano provider using Blockfrost API

import { BaseBlockchainProvider } from './base-provider'

export class CardanoProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const apiKey = import.meta.env.VITE_BLOCKFROST_API_KEY

    if (!apiKey || apiKey === 'YourBlockfrostApiKeyHere') {
      throw new Error(
        'Blockfrost API key is required. Please add VITE_BLOCKFROST_API_KEY to your .env.local file.'
      )
    }

    const response = await fetch(
      `https://cardano-mainnet.blockfrost.io/api/v0/addresses/${address}`,
      {
        headers: {
          project_id: apiKey,
        },
      }
    )

    if (!response.ok) {
      if (response.status === 400) {
        throw new Error('Invalid Cardano address format')
      }
      if (response.status === 403) {
        throw new Error('Invalid Blockfrost API key or access denied')
      }
      if (response.status === 404) {
        throw new Error('Address not found on Cardano network')
      }
      throw new Error(`Cardano API error: ${response.status}`)
    }

    const data = await response.json()
    const assets: { unit: string; quantity: string }[] = data.amount
    const totalLovelace = assets.find((asset) => asset.unit === 'lovelace')?.quantity || '0'
    return totalLovelace
  }
}
