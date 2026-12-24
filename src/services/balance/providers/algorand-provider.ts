// Algorand provider using AlgoExplorer API

import { BaseBlockchainProvider } from './base-provider'

export class AlgorandProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const response = await fetch(
      `https://algoindexer.algoexplorerapi.io/v2/accounts/${address}`
    )

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Address not found on Algorand network')
      }
      throw new Error(`Algorand API error: ${response.status}`)
    }

    const data = await response.json()

    if (!data.account) {
      throw new Error('Invalid Algorand address or account not found')
    }

    return data.account.amount.toString()
  }
}
