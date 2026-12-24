import { Triangle, Hexagon, Bitcoin } from 'lucide-react'
import type { IconType } from '../config/networks'

export const renderIcon = (type: IconType, colorClass: string) => {
  switch (type) {
    case 'circle':
      return <div className={`w-4 h-4 rounded-full ${colorClass}`} />
    case 'hexagon':
      return <Hexagon className={`w-4 h-4 ${colorClass.replace('bg-', 'text-')}`} />
    case 'triangle':
      return <Triangle className={`w-4 h-4 ${colorClass.replace('bg-', 'text-')}`} />
    case 'bitcoin':
      return <Bitcoin className="w-4 h-4 text-orange-500" />
    default:
      return <div className={`w-4 h-4 rounded-full ${colorClass}`} />
  }
}
