// SafroChain provider using @cosmjs/stargate

import { BaseBlockchainProvider } from './base-provider'

export class SafroChainProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    // Dynamic import to avoid issues with SSR/bundlers
    const { StargateClient } = await import('@cosmjs/stargate')

    const RPC = 'https://rpc1.safrochain.network'
    const DENOM = 'usaf'

    // Connect to SafroChain RPC
    const client = await StargateClient.connect(RPC)

    // Get balance for the address
    const balance = await client.getBalance(address, DENOM)

    return balance.amount
  }

  protected convertToNative(rawBalance: string): string {
    // Override for SafroChain: 1 SAF = 1,000,000 usaf
    const balance = parseFloat(rawBalance)
    return (balance / 1000000).toFixed(6)
  }
}
