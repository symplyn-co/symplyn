import { useEffect, useRef } from 'react'

type Point3 = [number, number, number]

const phi = (1 + Math.sqrt(5)) / 2
const vertices: Point3[] = [
  [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
  [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
  [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
]
const faces: Array<[number, number, number]> = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
]

export default function WhyUsObject() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    let width = 1
    let height = 1
    let pixelRatio = 1
    let pointerX = 0
    let pointerY = 0
    let scrollProgress = 0
    let frame = 0

    const project = (point: Point3): { x: number; y: number; z: number } => {
      const [x0, y0, z0] = point
      const yaw = .34 + pointerX * .42 + scrollProgress * .62
      const pitch = -.22 + pointerY * .32 + scrollProgress * .78
      const x1 = x0 * Math.cos(yaw) - z0 * Math.sin(yaw)
      const z1 = x0 * Math.sin(yaw) + z0 * Math.cos(yaw)
      const y2 = y0 * Math.cos(pitch) - z1 * Math.sin(pitch)
      const z2 = y0 * Math.sin(pitch) + z1 * Math.cos(pitch)
      const depth = 4.8 + z2
      const scale = Math.min(width, height) * .38 * (4.8 / depth)
      return { x: width / 2 + x1 * scale, y: height / 2 + y2 * scale, z: z2 }
    }

    const draw = () => {
      frame = 0
      if (!context) return
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.clearRect(0, 0, width, height)

      const glow = context.createRadialGradient(width * .4, height * .34, 0, width * .5, height * .5, width * .48)
      glow.addColorStop(0, 'rgba(124,58,237,.15)')
      glow.addColorStop(1, 'rgba(91,94,244,0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      const projected = vertices.map(project)
      const sortedFaces = faces.map(indices => {
        const points = indices.map(index => projected[index])
        const [a, b, c] = points
        const ux = b.x - a.x, uy = b.y - a.y
        const vx = c.x - a.x, vy = c.y - a.y
        const facing = ux * vy - uy * vx
        const depth = (a.z + b.z + c.z) / 3
        return { points, depth, facing }
      }).sort((a, b) => a.depth - b.depth)

      for (const face of sortedFaces) {
        const [a, b, c] = face.points
        const light = Math.min(.92, .4 + Math.abs(face.facing) / 6200 + (face.depth + 1.8) * .08)
        const colors = face.depth > .25 ? ['#a7a1ff', '#7c3aed'] : ['#5b5ef4', '#312b78']
        const gradient = context.createLinearGradient(a.x, a.y, c.x, c.y)
        gradient.addColorStop(0, colors[0])
        gradient.addColorStop(1, colors[1])
        context.beginPath()
        context.moveTo(a.x, a.y)
        context.lineTo(b.x, b.y)
        context.lineTo(c.x, c.y)
        context.closePath()
        context.globalAlpha = light
        context.fillStyle = gradient
        context.fill()
        context.globalAlpha = .72
        context.strokeStyle = 'rgba(255,255,255,.74)'
        context.lineWidth = .85
        context.stroke()
      }
      context.globalAlpha = 1
      for (const point of projected) {
        context.beginPath()
        context.arc(point.x, point.y, 1.6, 0, Math.PI * 2)
        context.fillStyle = '#ffffff'
        context.fill()
      }
    }

    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(draw) }
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      schedule()
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      pointerX = (event.clientX - rect.left) / Math.max(rect.width, 1) - .5
      pointerY = (event.clientY - rect.top) / Math.max(rect.height, 1) - .5
      schedule()
    }
    const onPointerLeave = () => { pointerX = 0; pointerY = 0; schedule() }
    const updateScroll = () => { const stage = canvas.closest('.why-scene-stage'); if (!stage) return; const rect = stage.getBoundingClientRect(); scrollProgress = Math.max(0, Math.min(1, (window.innerHeight * .8 - rect.top) / (rect.height + window.innerHeight * .4))); schedule() }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    canvas.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    resize(); updateScroll()

    return () => {
      observer.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} className="why-object-canvas" role="img" aria-label="Interactive faceted 3D form" />
}
