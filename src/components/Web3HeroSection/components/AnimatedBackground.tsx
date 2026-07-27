import { useNetworkAnimation } from '../hooks/useNetworkAnimation'
import { NETWORK_NODES, CONNECTIONS } from '../config/networkNodes'

export const AnimatedBackground = () => {
  const canvasRef = useNetworkAnimation(NETWORK_NODES, CONNECTIONS)

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-60"
      style={{ background: 'radial-gradient(ellipse at center, rgba(99, 126, 234, 0.1) 0%, transparent 70%)' }}
    />
  )
}
