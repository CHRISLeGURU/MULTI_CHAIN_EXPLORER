import { useState } from 'react'
import { getBalance, validateAddress } from '@/services/balance'
import type { BalanceResult } from '@/services/balance'
import type { Network } from '../config/networks'
import { SUPPORTED_NETWORKS } from '../config/networks'

export const useBalanceChecker = () => {
  const [selectedNetwork, setSelectedNetwork] = useState<Network | null>(null)
  const [address, setAddress] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [balance, setBalance] = useState<BalanceResult | null>(null)
  const [error, setError] = useState('')
  const [validationError, setValidationError] = useState('')
  const [isNetworkListExpanded, setIsNetworkListExpanded] = useState(false)

  const handleAddressChange = (value: string) => {
    setAddress(value)
    setValidationError('')
    setError('')
    
    if (value.trim() && selectedNetwork && !validateAddress(value.trim(), selectedNetwork.id)) {
      setValidationError(`Invalid ${selectedNetwork.name} address format`)
    }
  }

  const handleNetworkChange = (network: Network) => {
    setSelectedNetwork(network)
    setAddress('')
    setBalance(null)
    setError('')
    setValidationError('')
    setIsNetworkListExpanded(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!address.trim()) {
      setError('Please enter a wallet address')
      return
    }

    if (!selectedNetwork || !validateAddress(address.trim(), selectedNetwork.id)) {
      setError(`Invalid ${selectedNetwork?.name} address format`)
      return
    }

    if (!SUPPORTED_NETWORKS.includes(selectedNetwork.id)) {
      setError(`${selectedNetwork.name} support is coming soon! Try Bitcoin, Ethereum, Cardano, Sui, Solana, BNB Chain, Polygon, or Avalanche for now.`)
      return
    }

    setIsLoading(true)
    setError('')
    setBalance(null)

    try {
      const result = await getBalance(address.trim(), selectedNetwork.id)
      setBalance(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch balance')
    } finally {
      setIsLoading(false)
    }
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(address)
  }

  const openExplorer = () => {
    if (address.trim() && selectedNetwork) {
      window.open(`${selectedNetwork.explorerUrl}${address.trim()}`, '_blank')
    }
  }

  return {
    selectedNetwork,
    address,
    isLoading,
    balance,
    error,
    validationError,
    isNetworkListExpanded,
    setSelectedNetwork,
    handleAddressChange,
    handleNetworkChange,
    handleSubmit,
    copyAddress,
    openExplorer,
    setIsNetworkListExpanded,
  }
}
