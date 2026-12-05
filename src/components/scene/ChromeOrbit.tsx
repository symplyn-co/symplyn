import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, CSSProperties } from 'react'
import type { OrbitInteraction } from '../../AppShared'

type Props = {
  theme?: 'light' | 'dark' | 'light-page'
  className?: string
  interaction?: OrbitInteraction
  isStatic?: boolean
  interactive?: boolean
}

const rings = [
  { diameter: '82%', x: 68, y: -24, z: 14, speed: 26000, reverse: 1, start: '12deg' },
  { diameter: '73%', x: -55, y: 32, z: -24, speed: 22000, reverse: -1, start: '104deg' },
  { diameter: '64%', x: 28, y: 66, z: 42, speed: 18000, reverse: 1, start: '218deg' },
  { diameter: '55%', x: -72, y: -18, z: -46, speed: 14500, reverse: -1, start: '300deg' },
]

export default function ChromeOrbit({ theme = 'light', className = '', interaction = 'idle', isStatic = false, interactive = true }: Props) {
  const rootRef = useRef<HTMLElement | null>(null)
  const ringRefs = useRef<Array<HTMLSpanElement | null>>([])
  const motionRef = useRef({
    pointerX: 0, pointerY: 0, targetX: 0, targetY: 0, hovered: false, speedScale: 1,
    halo: 1, from: 1, to: 0, transitionAt: 0, duration: 1200, time: 0, started: false,
    spinX: 0, spinY: 0, spinZ: 0, velocityX: 0, velocityY: 0, velocityZ: 0,
    dragging: false, lastX: 0, lastY: 0,
  })
  const [staticHalo, setStaticHalo] = useState(false)
  const staticHaloRef = useRef(false)
  const [haloPressed, setHaloPressed] = useState(false)
  const [staticMode, setStaticMode] = useState(isStatic)
  const staticModeRef = useRef(staticMode)
  const holdTimer = useRef(0)
  const dragPointerId = useRef<number | null>(null)
  const dragDistance = useRef(0)
  const suppressClick = useRef(false)
  const suppressClickTimer = useRef(0)

  useEffect(() => {
    setStaticMode(isStatic)
    staticModeRef.current = isStatic
  }, [isStatic])

  const startHaloTransition = useCallback((target: number, duration = 900) => {
    const state = motionRef.current
    state.from = state.halo
    state.to = target
    state.transitionAt = performance.now()
    state.duration = duration
  }, [])

  const scheduleUnfold = useCallback((mode: 'static' | 'motion') => {
    window.clearTimeout(holdTimer.current)
    holdTimer.current = window.setTimeout(() => {
      if (!rootRef.current?.isConnected) return
      if (mode === 'static') {
        if (!staticHaloRef.current) return
        staticHaloRef.current = false
        setStaticHalo(false)
        setHaloPressed(false)
      } else {
        if (motionRef.current.to <= .5) return
        startHaloTransition(0)
        setHaloPressed(false)
      }
    }, 900 + 2500)
  }, [startHaloTransition])

  const toggleHalo = useCallback(() => {
    if (!interactive) return
    window.clearTimeout(holdTimer.current)
    if (staticModeRef.current) {
      const next = !staticHaloRef.current
      staticHaloRef.current = next
      setStaticHalo(next)
      setHaloPressed(next)
      if (next) scheduleUnfold('static')
      return
    }
    const state = motionRef.current
    const next = state.to > .5 ? 0 : 1
    startHaloTransition(next)
    setHaloPressed(next > .5)
    if (next > .5) scheduleUnfold('motion')
  }, [interactive, scheduleUnfold, startHaloTransition])

  const onPointerEnter = () => {
    if (!interactive || staticModeRef.current) return
    motionRef.current.hovered = true
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!interactive || staticModeRef.current || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const state = motionRef.current
    const bounds = event.currentTarget.getBoundingClientRect()
    state.targetX = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2))
    state.targetY = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2))
    if (state.dragging && dragPointerId.current === event.pointerId) {
      event.preventDefault()
      const dx = event.clientX - state.lastX
      const dy = event.clientY - state.lastY
      state.lastX = event.clientX
      state.lastY = event.clientY
      dragDistance.current += Math.hypot(dx, dy)
      if (dragDistance.current > 5) suppressClick.current = true
      state.spinX += dy * .35
      state.spinY += dx * .35
      state.spinZ += dx * .2
      state.velocityX = dy * .08
      state.velocityY = dx * .08
      state.velocityZ = dx * .045
    }
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!interactive || staticModeRef.current || event.pointerType !== 'mouse' || event.button !== 0 || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const state = motionRef.current
    dragPointerId.current = event.pointerId
    dragDistance.current = 0
    state.dragging = true
    state.lastX = event.clientX
    state.lastY = event.clientY
    event.currentTarget.classList.add('is-dragging')
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { dragPointerId.current = null; state.dragging = false; event.currentTarget.classList.remove('is-dragging') }
  }

  const finishDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (dragPointerId.current !== event.pointerId) return
    dragPointerId.current = null
    event.currentTarget.classList.remove('is-dragging')
    motionRef.current.dragging = false
    if (suppressClick.current) {
      window.clearTimeout(suppressClickTimer.current)
      suppressClickTimer.current = window.setTimeout(() => { suppressClick.current = false }, 450)
    }
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    } catch { /* The browser may already have released capture. */ }
  }

  const onPointerLeave = () => {
    const state = motionRef.current
    state.hovered = false
    if (!state.dragging) { state.targetX = 0; state.targetY = 0 }
  }

  const onClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (suppressClick.current) {
      suppressClick.current = false
      window.clearTimeout(suppressClickTimer.current)
      event.preventDefault()
      return
    }
    toggleHalo()
  }

  useEffect(() => {
    if (staticMode) return
    const root = rootRef.current
    if (!root) return
    const state = motionRef.current
    if (!state.started) {
      state.halo = 1
      state.from = 1
      state.to = 0
      state.transitionAt = performance.now()
      state.duration = 1200
      state.started = true
    }
    let frame = 0
    let visible = !('IntersectionObserver' in window)
    let running = false
    let previousTime = 0

    const paint = (now: number) => {
      if (!running || document.hidden || !visible) { running = false; previousTime = 0; return }
      const dt = previousTime ? Math.min(64, now - previousTime) : 0
      const frameScale = dt / 16.67
      previousTime = now
      state.time += dt
      if (state.transitionAt) {
        const progress = Math.max(0, Math.min(1, (now - state.transitionAt) / state.duration))
        const eased = 1 - Math.pow(1 - progress, 3)
        state.halo = state.from + (state.to - state.from) * eased
        if (progress >= 1) state.transitionAt = 0
      }
      state.pointerX += (state.targetX - state.pointerX) * .08
      state.pointerY += (state.targetY - state.pointerY) * .08
      state.speedScale += ((state.hovered ? 1.18 : 1) - state.speedScale) * .06
      if (!state.dragging) {
        state.spinX += state.velocityX * frameScale
        state.spinY += state.velocityY * frameScale
        state.spinZ += state.velocityZ * frameScale
        const friction = Math.pow(.92, frameScale)
        state.velocityX *= friction
        state.velocityY *= friction
        state.velocityZ *= friction
        if (Math.abs(state.velocityX) < .012) state.velocityX = 0
        if (Math.abs(state.velocityY) < .012) state.velocityY = 0
        if (Math.abs(state.velocityZ) < .012) state.velocityZ = 0
      }
      const halo = state.halo
      root.style.transform = `translate3d(${Math.sin(state.time * .00012) * 2}px, ${Math.cos(state.time * .00009) * 2}px, 0) rotateX(${18 - state.pointerY * 14}deg) rotateY(${state.pointerX * 14}deg) rotateZ(-6deg)`
      rings.forEach((ring, index) => {
        const element = ringRefs.current[index]
        if (!element) return
        const phase = state.time * state.speedScale * 360 / ring.speed * ring.reverse
        const x = ring.x * (1 - halo) + 44 * halo + phase * (index % 2 ? 1 : .5) - state.pointerY * 7 + state.spinX
        const y = ring.y * (1 - halo) + phase * (index % 2 ? .5 : -1) + state.pointerX * 7 + state.spinY
        const z = ring.z * (1 - halo) - 12 * halo + phase * (index % 2 ? -.3 : .35) + state.spinZ
        element.style.transform = `translate(-50%, -50%) rotateX(${x}deg) rotateY(${y}deg) rotateZ(${z}deg)`
      })
      frame = requestAnimationFrame(paint)
    }

    const run = () => {
      if (!running && visible && !document.hidden) { running = true; previousTime = 0; frame = requestAnimationFrame(paint) }
    }
    const pause = () => { running = false; cancelAnimationFrame(frame); previousTime = 0 }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      visible = Boolean(entries[0]?.isIntersecting)
      if (visible) run()
      else pause()
    }, { rootMargin: '100px' }) : undefined
    observer?.observe(root)
    if (visible) run()
    const onVisibility = () => document.hidden ? pause() : run()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      pause()
      observer?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearTimeout(holdTimer.current)
      window.clearTimeout(suppressClickTimer.current)
      state.dragging = false
      root.style.removeProperty('transform')
      ringRefs.current.forEach(element => element?.style.removeProperty('transform'))
    }
  }, [staticMode])

  const classNames = `co-orbit ${staticMode ? 'co-static' : 'co-motion'} ${interactive ? 'co-interactive' : 'co-view-only'} ${staticHalo ? 'is-halo' : ''} co-studio-${theme} ${className}`
  const ringsMarkup = <span className="co-stage" aria-hidden="true"><span className="co-assembly">{rings.map((ring, index) => <span
    key={ring.diameter}
    ref={element => { ringRefs.current[index] = element }}
    className={`co-ring co-ring-${index + 1}`}
    style={{ '--co-diameter': ring.diameter, '--co-start': ring.start } as CSSProperties}
  />)}</span></span>

  if (!interactive) return <div ref={element => { rootRef.current = element }} className={classNames} data-interaction={interaction} aria-hidden="true">{ringsMarkup}</div>

  return <button
    ref={element => { rootRef.current = element }}
    type="button"
    className={classNames}
    data-interaction={interaction}
    aria-label="Chrome Orbit. Activate to fold or unfold the orbit rings."
    aria-pressed={haloPressed}
    onClick={onClick}
    onPointerEnter={onPointerEnter}
    onPointerMove={onPointerMove}
    onPointerDown={onPointerDown}
    onPointerUp={finishDrag}
    onPointerCancel={finishDrag}
    onLostPointerCapture={finishDrag}
    onPointerLeave={onPointerLeave}
  >{ringsMarkup}</button>
}
