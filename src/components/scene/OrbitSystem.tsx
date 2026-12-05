import { useEffect, useRef } from 'react'

type Theme = 'light' | 'dark'
type OrbitInteraction = 'idle' | 'focus' | 'typing' | 'invalid' | 'success'
type Props = { theme?: Theme; className?: string; interaction?: OrbitInteraction }
type Planet = { orbit: number; phase: number; speed: number; size: number; color: string; direction: number }
type Orbit = { rx: number; ry: number; rotate: number }

const planetColors = ['#5b5ef4', '#7c3aed', '#06b6d4', '#a78bfa']
const planets: Planet[] = [
  { orbit: 0, phase: .2, speed: .34, size: 8, color: planetColors[0], direction: 1 },
  { orbit: 1, phase: 2.4, speed: .22, size: 6, color: planetColors[1], direction: -1 },
  { orbit: 2, phase: 4.1, speed: .16, size: 10, color: planetColors[2], direction: 1 },
  { orbit: 1, phase: 1.1, speed: .27, size: 5, color: planetColors[3], direction: -1 },
  { orbit: 0, phase: 3.5, speed: .18, size: 6, color: planetColors[2], direction: -1 },
]

function CanvasOrbit({ theme = 'light', className = '', interaction = 'idle' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const interactionRef = useRef<OrbitInteraction>(interaction)
  const interactionChangedAt = useRef(performance.now())
  useEffect(() => { interactionRef.current = interaction; interactionChangedAt.current = performance.now() }, [interaction])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
    const starCount = mobile ? 28 : 36
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: Math.random() * .8 + .18,
      phase: Math.random() * Math.PI * 2, drift: (Math.random() - .5) * .0003,
      color: planetColors[i % planetColors.length],
    }))
    const orbits: Orbit[] = [
      { rx: .62, ry: .32, rotate: -.22 },
      { rx: .78, ry: .46, rotate: .56 },
      { rx: .52, ry: .72, rotate: -.72 },
    ]

    let width = 0, height = 0, dpr = 1, raf = 0, running = false
    let enteredAt = performance.now(), last = performance.now(), elapsed = 0
    let pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 }, hovered = false

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const onPointer = (event: PointerEvent) => {
      target.x = event.clientX / Math.max(window.innerWidth, 1) - .5
      target.y = event.clientY / Math.max(window.innerHeight, 1) - .5
      hovered = true
    }
    const onLeave = () => { hovered = false; target.x = 0; target.y = 0 }

    const ellipsePath = (orbit: Orbit, cx: number, cy: number, radius: number, start: number, end: number) => {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(orbit.rotate + pointer.y * .018)
      ctx.scale(1, orbit.ry / orbit.rx)
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * orbit.rx, radius * orbit.rx, 0, start, end)
      ctx.restore()
    }

    const drawHalf = (orbit: Orbit, cx: number, cy: number, radius: number, start: number, reveal: number, front: boolean) => {
      const end = start + Math.PI * reveal
      const baseWidth = Math.max(3.5, Math.min(width, height) * .012)
      const opacity = theme === 'dark' ? (front ? .72 : .32) : (front ? .84 : .42)
      const gradient = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius)
      if (theme === 'dark') { gradient.addColorStop(0, `rgba(139,139,255,${opacity})`); gradient.addColorStop(1, `rgba(167,139,250,${opacity})`) }
      else { gradient.addColorStop(0, `rgba(91,94,244,${opacity})`); gradient.addColorStop(1, `rgba(124,58,237,${opacity})`) }
      ellipsePath(orbit, cx, cy, radius, start, end)
      ctx.lineCap = 'round'
      ctx.strokeStyle = theme === 'dark' ? 'rgba(167,139,250,.12)' : 'rgba(91,94,244,.13)'
      ctx.lineWidth = baseWidth * 2.2
      ctx.stroke()
      ellipsePath(orbit, cx, cy, radius, start, end)
      ctx.strokeStyle = gradient
      ctx.lineWidth = baseWidth * (front ? 1 : .82)
      ctx.stroke()
      ellipsePath(orbit, cx - baseWidth * .42, cy - baseWidth * .42, radius, start, end)
      ctx.strokeStyle = theme === 'dark' ? 'rgba(229,226,255,.38)' : 'rgba(224,224,255,.48)'
      ctx.lineWidth = Math.max(1, baseWidth * .3)
      ctx.stroke()
    }

    const draw = (now: number) => {
      if (!running) return
      if (mobile && now - last < 33) { raf = requestAnimationFrame(draw); return }
      const delta = Math.min(40, now - last); last = now; elapsed += delta / 1000
      pointer.x += (target.x - pointer.x) * .045; pointer.y += (target.y - pointer.y) * .045
      ctx.clearRect(0, 0, width, height)
      const state = interactionRef.current
      const burst = state === 'success' ? Math.max(0, 1 - (now - interactionChangedAt.current) / 950) : 0
      const shake = state === 'invalid' ? Math.sin(now * .05) * 3 : 0
      const pulse = state === 'typing' ? Math.sin(now * .006) * .025 : 0
      const offsetX = Math.max(-10, Math.min(10, pointer.x * (hovered ? 10 : 0))) + shake
      const offsetY = Math.max(-10, Math.min(10, pointer.y * (hovered ? 10 : 0)))
      const cx = width / 2 + offsetX, cy = height / 2 + offsetY
      const radius = Math.min(width, height) * .5 * .78 * (1 + pulse + burst * .12)
      const entrance = Math.min(1, Math.max(0, (now - enteredAt) / 1300))

      stars.forEach((star) => {
        star.x = (star.x + star.drift * delta + 1) % 1
        const twinkle = .2 + Math.sin(elapsed * 1.5 + star.phase) * .12
        ctx.fillStyle = `${star.color}${Math.round(Math.max(.06, twinkle) * 255).toString(16).padStart(2, '0')}`
        ctx.beginPath(); ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2); ctx.fill()
      })

      const distant = ctx.createRadialGradient(cx - radius * .2, cy - radius * .25, 0, cx, cy, radius * .9)
      distant.addColorStop(0, theme === 'dark' ? 'rgba(167,139,250,.08)' : 'rgba(91,94,244,.07)')
      distant.addColorStop(1, 'rgba(167,139,250,0)')
      ctx.fillStyle = distant; ctx.beginPath(); ctx.arc(cx, cy, radius * .9, 0, Math.PI * 2); ctx.fill()

      orbits.forEach((orbit, index) => {
        const reveal = Math.max(0, Math.min(1, entrance * 1.25 - index * .16))
        if (!reveal) return
        drawHalf(orbit, cx, cy, radius, Math.PI, reveal, false)
      })

      planets.forEach((planet) => {
        const orbit = orbits[planet.orbit]
        const stateSpeed = state === 'focus' ? 1.55 : state === 'typing' ? 1.28 : state === 'success' ? 1 + burst * 1.8 : 1
        const angle = planet.phase + elapsed * planet.speed * planet.direction * (reduced ? .18 : (hovered ? 1.25 : 1) * stateSpeed)
        const depth = (Math.sin(angle) + 1) / 2
        const px = Math.cos(angle) * radius * orbit.rx
        const py = Math.sin(angle) * radius * orbit.ry
        const c = Math.cos(orbit.rotate), s = Math.sin(orbit.rotate)
        const x = cx + px * c - py * s, y = cy + px * s + py * c
        const size = planet.size * (.68 + depth * .62) * (reduced ? .88 : 1)
        const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 4.8)
        glow.addColorStop(0, `${planet.color}cc`); glow.addColorStop(1, `${planet.color}00`)
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, size * 4.8, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = planet.color; ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill()
      })

      orbits.forEach((orbit, index) => {
        const reveal = Math.max(0, Math.min(1, entrance * 1.25 - index * .16))
        if (!reveal) return
        drawHalf(orbit, cx, cy, radius, 0, reveal, true)
      })

      if (entrance < 1) canvas.style.opacity = String(Math.min(1, entrance * 1.5))
      raf = requestAnimationFrame(draw)
    }
    const start = () => { if (running || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(draw) }
    const stop = () => { running = false; cancelAnimationFrame(raf) }
    const onVisibility = () => document.hidden ? stop() : start()
    const io = new IntersectionObserver(([entry]) => entry?.isIntersecting ? start() : stop(), { threshold: .01 })
    io.observe(canvas)
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize()
    window.addEventListener('pointermove', onPointer, { passive: true }); window.addEventListener('pointerleave', onLeave); canvas.addEventListener('pointerleave', onLeave); document.addEventListener('visibilitychange', onVisibility); start()
    return () => { stop(); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', onPointer); window.removeEventListener('pointerleave', onLeave); canvas.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', onVisibility) }
  }, [theme])

  return <canvas ref={canvasRef} className={`orbit-system ${className} orbit-interaction-${interaction}`} aria-hidden="true" />
}

export default function OrbitSystem(props: Props) { return <CanvasOrbit {...props} /> }
