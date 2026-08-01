export interface NetworkNode {
  id: string
  name: string
  color: string
  x: number
  y: number
  size: number
}

export interface Connection {
  from: string
  to: string
}

export const NETWORK_NODES: NetworkNode[] = [
  { id: 'btc', name: 'Bitcoin', color: '#f7931a', x: 0.2, y: 0.3, size: 8 },
  { id: 'eth', name: 'Ethereum', color: '#627eea', x: 0.8, y: 0.2, size: 10 },
  { id: 'ada', name: 'Cardano', color: '#0033ad', x: 0.7, y: 0.7, size: 6 },
  { id: 'sol', name: 'Solana', color: '#9945ff', x: 0.3, y: 0.8, size: 7 },
  { id: 'sui', name: 'Sui', color: '#4da2ff', x: 0.9, y: 0.5, size: 5 },
  { id: 'bnb', name: 'BNB Chain', color: '#f3ba2f', x: 0.1, y: 0.1, size: 7 },
  { id: 'matic', name: 'Polygon', color: '#8247e5', x: 0.6, y: 0.4, size: 6 },
  { id: 'avax', name: 'Avalanche', color: '#e84142', x: 0.4, y: 0.2, size: 6 },
]

export const CONNECTIONS: Connection[] = [
  { from: 'btc', to: 'eth' },
  { from: 'eth', to: 'ada' },
  { from: 'sol', to: 'sui' },
  { from: 'ada', to: 'bnb' },
  { from: 'eth', to: 'sol' },
  { from: 'bnb', to: 'matic' },
  { from: 'matic', to: 'avax' },
]
