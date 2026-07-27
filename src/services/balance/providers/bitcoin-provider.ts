// Bitcoin provider using BlockCypher API

import { BaseBlockchainProvider } from './base-provider'

export class BitcoinProvider extends BaseBlockchainProvider {
  async fetchRawBalance(address: string): Promise<string> {
    const response = await fetch(
      `https://api.blockcypher.com/v1/btc/main/addrs/${address}/balance`
    )

    if (!response.ok) {
      throw new Error(`Bitcoin API error: ${response.status}`)
    }

    const data = await response.json()
    return data.balance.toString()
  }
}
