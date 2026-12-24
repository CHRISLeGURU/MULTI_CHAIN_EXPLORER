// Provider registry - manages blockchain provider instances

import { BaseBlockchainProvider } from './providers/base-provider'
import { BitcoinProvider } from './providers/bitcoin-provider'
import { EthereumProvider } from './providers/ethereum-provider'
import { CardanoProvider } from './providers/cardano-provider'
import { SuiProvider } from './providers/sui-provider'
import { SolanaProvider } from './providers/solana-provider'
import { AlgorandProvider } from './providers/algorand-provider'
import { BnbProvider } from './providers/bnb-provider'
import { PolygonProvider } from './providers/polygon-provider'
import { AvalancheProvider } from './providers/avalanche-provider'
import { SafroChainProvider } from './providers/safrochain-provider'

export class ProviderRegistry {
  private static instance: ProviderRegistry
  private providers: Map<string, BaseBlockchainProvider> = new Map()

  private constructor() {
    this.registerProviders()
  }

  static getInstance(): ProviderRegistry {
    if (!ProviderRegistry.instance) {
      ProviderRegistry.instance = new ProviderRegistry()
    }
    return ProviderRegistry.instance
  }

  private registerProviders(): void {
    this.providers.set('bitcoin', new BitcoinProvider('bitcoin'))
    this.providers.set('ethereum', new EthereumProvider('ethereum'))
    this.providers.set('cardano', new CardanoProvider('cardano'))
    this.providers.set('sui', new SuiProvider('sui'))
    this.providers.set('solana', new SolanaProvider('solana'))
    this.providers.set('algorand', new AlgorandProvider('algorand'))
    this.providers.set('bnb-chain', new BnbProvider('bnb-chain'))
    this.providers.set('polygon', new PolygonProvider('polygon'))
    this.providers.set('avalanche', new AvalancheProvider('avalanche'))
    this.providers.set('safrochain', new SafroChainProvider('safrochain'))
  }

  getProvider(network: string): BaseBlockchainProvider {
    const provider = this.providers.get(network.toLowerCase())
    if (!provider) {
      throw new Error(`Network ${network} is not yet supported`)
    }
    return provider
  }

  hasProvider(network: string): boolean {
    return this.providers.has(network.toLowerCase())
  }

  getSupportedNetworks(): string[] {
    return Array.from(this.providers.keys())
  }
}

export const providerRegistry = ProviderRegistry.getInstance()
