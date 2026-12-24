// Centralized address validation for different blockchains

export class AddressValidator {
  static validate(address: string, network: string): boolean {
    if (!address || !address.trim()) {
      return false
    }

    const normalizedNetwork = network.toLowerCase()

    switch (normalizedNetwork) {
      case 'bitcoin':
        return this.validateBitcoin(address)
      case 'ethereum':
      case 'bnb-chain':
      case 'polygon':
      case 'avalanche':
        return this.validateEVM(address)
      case 'cardano':
        return this.validateCardano(address)
      case 'sui':
        return this.validateSui(address)
      case 'solana':
        return this.validateSolana(address)
      case 'algorand':
        return this.validateAlgorand(address)
      case 'safrochain':
        return this.validateSafroChain(address)
      default:
        return true // Allow unknown networks to pass validation
    }
  }

  private static validateBitcoin(address: string): boolean {
    // Bitcoin addresses: starts with 1, 3, or bc1
    return /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$|^bc1[a-z0-9]{39,59}$/.test(address)
  }

  private static validateEVM(address: string): boolean {
    // EVM-compatible: starts with 0x and 40 hex characters
    return /^0x[a-fA-F0-9]{40}$/.test(address)
  }

  private static validateCardano(address: string): boolean {
    // Cardano: Shelley (addr1) or Byron (Base58)
    return /^addr1[a-z0-9]+$/.test(address) || /^[1-9A-HJ-NP-Za-km-z]+$/.test(address)
  }

  private static validateSui(address: string): boolean {
    // Sui: starts with 0x and 64 hex characters
    return /^0x[a-fA-F0-9]{64}$/.test(address)
  }

  private static validateSolana(address: string): boolean {
    // Solana: Base58 encoded, typically 32-44 characters
    return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)
  }

  private static validateAlgorand(address: string): boolean {
    // Algorand: Base32 encoded, 58 characters
    return /^[A-Z2-7]{58}$/.test(address)
  }

  private static validateSafroChain(address: string): boolean {
    // SafroChain: Cosmos bech32 format, starts with addr_safro
    return /^addr_safro[a-z0-9]+$/.test(address)
  }
}
