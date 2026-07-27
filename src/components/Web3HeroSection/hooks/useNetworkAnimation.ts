import { useEffect, useRef } from 'react'
import type { NetworkNode, Connection } from '../config/networkNodes'

export const useNetworkAnimation = (
  networks: NetworkNode[],
  connections: Connection[]
) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let time = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)
      time += 0.01

      // Draw connections
      connections.forEach((connection, index) => {
        const fromNode = networks.find(n => n.id === connection.from)
        const toNode = networks.find(n => n.id === connection.to)
        
        if (fromNode && toNode) {
          const fromX = fromNode.x * canvas.offsetWidth
          const fromY = fromNode.y * canvas.offsetHeight
          const toX = toNode.x * canvas.offsetWidth
          const toY = toNode.y * canvas.offsetHeight

          // Animated gradient line
          const gradient = ctx.createLinearGradient(fromX, fromY, toX, toY)
          const alpha = (Math.sin(time * 2 + index) + 1) * 0.3 + 0.1
          gradient.addColorStop(0, `${fromNode.color}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`)
          gradient.addColorStop(1, `${toNode.color}${Math.floor(alpha * 255).toString(16).padStart(2, '0')}`)

          ctx.strokeStyle = gradient
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(fromX, fromY)
          ctx.lineTo(toX, toY)
          ctx.stroke()

          // Flowing particles
          const progress = (Math.sin(time * 3 + index) + 1) / 2
          const particleX = fromX + (toX - fromX) * progress
          const particleY = fromY + (toY - fromY) * progress
          
          ctx.fillStyle = fromNode.color
          ctx.beginPath()
          ctx.arc(particleX, particleY, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // Draw network nodes
      networks.forEach((node, index) => {
        const x = node.x * canvas.offsetWidth
        const y = node.y * canvas.offsetHeight
        const pulse = Math.sin(time * 2 + index) * 0.3 + 1

        // Outer glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, node.size * pulse * 3)
        gradient.addColorStop(0, `${node.color}40`)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, node.size * pulse * 3, 0, Math.PI * 2)
        ctx.fill()

        // Main node
        ctx.fillStyle = node.color
        ctx.beginPath()
        ctx.arc(x, y, node.size * pulse, 0, Math.PI * 2)
        ctx.fill()

        // Inner highlight
        ctx.fillStyle = '#ffffff40'
        ctx.beginPath()
        ctx.arc(x - node.size * 0.3, y - node.size * 0.3, node.size * 0.4, 0, Math.PI * 2)
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [networks, connections])

  return canvasRef
}
