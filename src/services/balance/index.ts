// Main entry point for balance service
// Maintains backward compatibility with the original API

export type { BalanceResult } from './types'
export { BLOCKCHAIN_CONFIGS, SUPPORTED_NETWORKS } from './config'
export { AddressValidator } from './validators'
export { providerRegistry } from './registry'
export { coinGeckoService } from './coingecko-service'

// Main balance checker function - maintains original API
import { providerRegistry } from './registry'
import { AddressValidator } from './validators'
import { BalanceResult } from './types'

export const getBalance = async (address: string, network: string): Promise<BalanceResult> => {
  if (!address.trim()) {
    throw new Error('Address is required')
  }

  const provider = providerRegistry.getProvider(network)
  return await provider.getBalance(address)
}

// Address validation function - maintains original API
export const validateAddress = (address: string, network: string): boolean => {
  return AddressValidator.validate(address, network)
}
