import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, Wallet, AlertCircle, Shield, Zap, Globe } from 'lucide-react'
import { useBalanceChecker } from './hooks/useBalanceChecker'
import { NetworkSelector } from './components/NetworkSelector'
import { AddressInput } from './components/AddressInput'
import { BalanceResultCard } from './components/BalanceResultCard'
import { EmptyState } from './components/EmptyState'
import { NETWORKS } from './config/networks'

interface BalanceCheckerProps {
  onBack: () => void
}

const BalanceChecker: React.FC<BalanceCheckerProps> = ({ onBack }) => {
  const {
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
  } = useBalanceChecker()

  // Initialize with Ethereum as default network
  useEffect(() => {
    if (!selectedNetwork) {
      setSelectedNetwork(NETWORKS[0])
    }
  }, [selectedNetwork, setSelectedNetwork])

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Gradient Overlays */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-12"
          >
            <Badge 
              variant="outline" 
              className="border-cyan-500/50 text-cyan-400 bg-cyan-500/10 backdrop-blur-sm px-4 py-2 mb-6"
            >
              <Search className="w-4 h-4 mr-2" />
              Balance Checker
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent mb-6">
              Check Your Balance
            </h1>
            
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Enter any wallet address and select a blockchain to instantly check the balance across multiple networks.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-cyan-400" />
                    Wallet Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Network Selection */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                      Select Network
                    </label>
                    {selectedNetwork && (
                      <NetworkSelector
                        selectedNetwork={selectedNetwork}
                        networks={NETWORKS}
                        isExpanded={isNetworkListExpanded}
                        onToggle={() => setIsNetworkListExpanded(!isNetworkListExpanded)}
                        onSelect={handleNetworkChange}
                      />
                    )}
                  </div>

                  {/* Address Input */}
                  {selectedNetwork && (
                    <AddressInput
                      value={address}
                      placeholder={selectedNetwork.placeholder}
                      validationError={validationError}
                      onChange={handleAddressChange}
                      onCopy={copyAddress}
                    />
                  )}

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <Button
                    onClick={handleSubmit}
                    disabled={isLoading || !!validationError}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 py-6 text-lg font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Checking Balance...
                      </div>
                    ) : (
                      <>
                        <Search className="mr-2 w-5 h-5" />
                        Check Balance
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Results Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {balance && selectedNetwork ? (
                <BalanceResultCard
                  balance={balance}
                  network={selectedNetwork}
                  onOpenExplorer={openExplorer}
                  onCopyAddress={copyAddress}
                />
              ) : (
                <EmptyState />
              )}
            </motion.div>
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-slate-800/50"
          >
            {[
              { icon: Shield, text: 'Secure & Private', desc: 'No data stored' },
              { icon: Zap, text: 'Real-time Data', desc: 'Live blockchain data' },
              { icon: Globe, text: 'Multi-Chain', desc: '9 networks ready' },
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{feature.text}</div>
                  <div className="text-xs text-slate-500">{feature.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default BalanceChecker
