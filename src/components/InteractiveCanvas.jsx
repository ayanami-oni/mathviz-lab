import React, { useRef, useEffect } from 'react'

const InteractiveCanvas = ({ draw, width = '100%', height = '500px', className = '' }) => {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    // Set canvas size
    const resizeAndDraw = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)

      // Initial draw
      if (draw) {
        draw(ctx, rect.width, rect.height)
      }
    }

    // Initial draw
    resizeAndDraw()

    // ResizeObserver for responsive redraw with debouncing
    let rafId = null
    const resizeObserver = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(resizeAndDraw)
    })

    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [draw])

  return (
    <div
      ref={containerRef}
      className={`canvas-container bg-white rounded-3xl ${className}`}
      style={{ width, height }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  )
}

export default InteractiveCanvas
