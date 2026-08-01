import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Wallet, Zap, Globe, Shield, ArrowRight, Github } from 'lucide-react'
import { AnimatedBackground } from './components/AnimatedBackground'
import { DashboardMockup } from './components/DashboardMockup'
import { BlockchainLogos } from './components/BlockchainLogos'

interface Web3HeroSectionProps {
  onNavigateToChecker: () => void
}

const Web3HeroSection: React.FC<Web3HeroSectionProps> = ({ onNavigateToChecker }) => {
  const handleGitHubClick = () => {
    window.open('https://github.com/CHRISLeGURU/MULTI_CHAIN_EXPLORER', '_blank')
  }

  return (
    <section className="relative min-h-screen bg-slate-950 overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge 
                variant="outline" 
                className="border-cyan-500/50 text-cyan-400 bg-cyan-500/10 backdrop-blur-sm px-4 py-2"
              >
                <Globe className="w-4 h-4 mr-2" />
                Multi-Chain Explorer
              </Badge>
            </motion.div>

            {/* Headlines */}
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent leading-tight"
                style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
              >
                One Portal.
                <br />
                <span className="text-cyan-400">Every Chain.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-2xl"
              >
                Explore all your crypto assets and their current USD value in one place. 
                Real-time data across 8+ blockchains. No more switching explorers.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg" 
                onClick={onNavigateToChecker}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 px-8 py-6 text-lg font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
              >
                Start Exploring
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                onClick={handleGitHubClick}
                className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-6 text-lg backdrop-blur-sm"
              >
                <Github className="mr-3 w-5 h-5" />
                <div className="flex flex-col items-start">
                  <span className="font-semibold">Open Source</span>
                  <span className="text-sm opacity-70">Star on GitHub</span>
                </div>
              </Button>
            </motion.div>

            {/* Blockchain Support */}
            <BlockchainLogos />

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              {[
                { icon: Shield, text: 'Free & Private' },
                { icon: Zap, text: 'Real-time Data' },
                { icon: Globe, text: '8+ Networks' },
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-400">
                  <feature.icon className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm">{feature.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Dashboard Mockup */}
          <div className="relative">
            <DashboardMockup />
            
            {/* Floating Network Badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="absolute -top-8 -left-8 hidden lg:block"
            >
              <Badge className="bg-orange-500/20 border-orange-500/50 text-orange-400">
                Bitcoin
              </Badge>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.7, duration: 0.5 }}
              className="absolute -bottom-4 -right-8 hidden lg:block"
            >
              <Badge className="bg-yellow-500/20 border-yellow-500/50 text-yellow-400">
                BNB Chain
              </Badge>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  )
}

export default Web3HeroSection
