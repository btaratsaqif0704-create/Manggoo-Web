import { useEffect, useRef } from 'react'

/**
 * Organic Liquid Splash & Gravity Droplet Physics Canvas.
 * Renders viscous mango juice ribbons and airborne droplets with natural gravity,
 * drag, and glossy specular highlights around the hero glass without cluttering it.
 */
export default function LiquidSplashCanvas({ burstTrigger = 0 }) {
  const canvasRef = useRef(null)
  const burstRef = useRef(burstTrigger)
  const dropletsRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let animationId = null
    let lastTime = performance.now()
    let ambientTimer = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const spawnDroplet = (originX, originY, spreadSpeed = 1) => {
      const side = Math.random() > 0.5 ? 1 : -1
      const angle = side * (0.28 + Math.random() * 0.95) - Math.PI / 2
      const speed = (130 + Math.random() * 210) * spreadSpeed
      const palette = ['#FFC627', '#FFB000', '#FF8C00', '#FF6B00', '#FFD85C']

      dropletsRef.current.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 28,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 35,
        radius: 2.2 + Math.random() * 5.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.95,
        life: 0,
        maxLife: 1.3 + Math.random() * 0.9,
      })
    }

    // Initial celebratory splash burst on mount
    if (!prefersReducedMotion) {
      for (let i = 0; i < 20; i++) {
        spawnDroplet(width * 0.5, height * 0.36, 1.05)
      }
    }

    const drawDroplet = (d) => {
      const speed = Math.hypot(d.vx, d.vy)
      const angle = Math.atan2(d.vy, d.vx)
      const stretch = Math.min(1 + speed / 340, 2.05)

      ctx.save()
      ctx.translate(d.x, d.y)
      ctx.rotate(angle)
      ctx.globalAlpha = d.alpha

      // Organic teardrop / stretched liquid bead
      ctx.beginPath()
      ctx.ellipse(0, 0, d.radius * stretch, d.radius * (1 / Math.sqrt(stretch)), 0, 0, Math.PI * 2)
      ctx.fillStyle = d.color
      ctx.fill()

      // Glossy specular catchlight for wet juicy realism
      ctx.beginPath()
      ctx.ellipse(
        d.radius * 0.22,
        -d.radius * 0.28,
        d.radius * 0.32,
        d.radius * 0.16,
        -0.3,
        0,
        Math.PI * 2
      )
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)'
      ctx.fill()

      ctx.restore()
    }

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      // Handle external splash triggers (hover / click)
      if (burstRef.current !== burstTrigger) {
        burstRef.current = burstTrigger
        for (let i = 0; i < 16; i++) {
          spawnDroplet(width * 0.5, height * 0.34, 1.15)
        }
      }

      // Gentle rhythmic ambient droplets so the liquid feels alive
      ambientTimer += dt
      if (ambientTimer > 0.38 && dropletsRef.current.length < 34) {
        ambientTimer = 0
        spawnDroplet(width * 0.5, height * 0.35, 0.78)
      }

      const gravity = 460 // Natural gravity acceleration px/s^2
      const drag = 0.992

      dropletsRef.current = dropletsRef.current.filter((d) => {
        d.life += dt
        d.vy += gravity * dt
        d.vx *= drag
        d.x += d.vx * dt
        d.y += d.vy * dt

        const progress = d.life / d.maxLife
        if (progress > 0.72) {
          d.alpha = Math.max(0, 1 - (progress - 0.72) / 0.28)
        }

        drawDroplet(d)
        return d.life < d.maxLife && d.y < height + 20
      })

      animationId = requestAnimationFrame(tick)
    }

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [burstTrigger])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  )
}
