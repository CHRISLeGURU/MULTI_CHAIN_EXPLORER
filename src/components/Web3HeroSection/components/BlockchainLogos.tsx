import { motion } from 'framer-motion'
import { Bitcoin } from 'lucide-react'

export const BlockchainLogos = () => {
  const blockchains = [
    { 
      name: 'Bitcoin', 
      icon: Bitcoin, 
      imageUrl: null,
      color: 'bg-orange-500 border-orange-400' 
    },
    { 
      name: 'Ethereum', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png',
      color: 'bg-blue-500 border-blue-400' 
    },
    { 
      name: 'BNB Chain', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png',
      color: 'bg-yellow-500 border-yellow-400' 
    },
    { 
      name: 'Polygon', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png',
      color: 'bg-purple-500 border-purple-400' 
    },
    { 
      name: 'Avalanche', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png',
      color: 'bg-red-500 border-red-400' 
    },
    { 
      name: 'Solana', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/4128/small/solana.png',
      color: 'bg-purple-500 border-purple-400' 
    },
    { 
      name: 'Cardano', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/975/small/cardano.png',
      color: 'bg-blue-100 border-blue-500' 
    },
    { 
      name: 'Sui', 
      icon: null, 
      imageUrl: 'https://assets.coingecko.com/coins/images/26375/small/sui_asset.jpeg',
      color: 'bg-cyan-500 border-cyan-400' 
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      className="flex items-center gap-6"
    >
      <span className="text-sm text-slate-400">Supported blockchains:</span>
      <div className="flex items-center">
        {blockchains.map((blockchain, index) => (
          <motion.div
            key={blockchain.name}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 + index * 0.1 }}
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-white shadow-lg ${blockchain.color} ${
              index > 0 ? '-ml-3' : ''
            }`}
            style={{ zIndex: blockchains.length - index }}
            title={blockchain.name}
          >
            {blockchain.imageUrl ? (
              <img 
                src={blockchain.imageUrl} 
                alt={blockchain.name}
                className="w-6 h-6 rounded-full"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent && !parent.querySelector('.fallback-text')) {
                    const fallback = document.createElement('span')
                    fallback.className = 'fallback-text text-xs font-bold'
                    fallback.textContent = blockchain.name.charAt(0)
                    parent.appendChild(fallback)
                  }
                }}
              />
            ) : blockchain.icon ? (
              <blockchain.icon className="w-5 h-5" />
            ) : (
              <span className="text-xs font-bold">{blockchain.name.charAt(0)}</span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
