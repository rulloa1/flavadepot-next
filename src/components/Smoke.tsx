'use client'

import { useEffect, useRef } from 'react'

const TINTS = ['197,160,89', '224,192,128', '197,160,89', '255,107,53']
const PUFFS = 46

type Puff = { x: number; age: number; speed: number; drift: number; size: number; tint: number }

function makeSprite(rgb: string) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 128
  const ctx = sprite.getContext('2d')
  if (ctx) {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, `rgba(${rgb},0.5)`)
    gradient.addColorStop(0.5, `rgba(${rgb},0.16)`)
    gradient.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
  }
  return sprite
}

/** Gold smoke rising behind the hero. Holds still for people who prefer reduced motion. */
export function Smoke() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const sprites = TINTS.map(makeSprite)
    const puffs: Puff[] = Array.from({ length: PUFFS }, (_, i) => ({
      x: Math.random(),
      age: i / PUFFS,
      speed: 0.00004 + Math.random() * 0.00003,
      drift: Math.random() * Math.PI * 2,
      size: 0.6 + Math.random() * 0.8,
      tint: i % TINTS.length,
    }))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let visible = true

    const draw = () => {
      const { width: w, height: h } = canvas
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'screen'
      // Narrow screens crowd the puffs together, so thin them out to keep text readable.
      const strength = 0.34 * Math.min(1, 0.25 + w / 1900)
      for (const p of puffs) {
        const size = (0.25 + p.age * 0.75) * p.size * Math.max(h * 0.6, 260)
        const sway = Math.sin(p.age * 5 + p.drift) * w * 0.07
        const x = p.x * w + sway
        const y = h * 1.08 - p.age * h * 1.15
        ctx.globalAlpha = Math.sin(p.age * Math.PI) * strength
        ctx.drawImage(sprites[p.tint], x - size / 2, y - size / 2, size, size)
      }
    }

    const tick = (now: number) => {
      const step = Math.min(now - last, 50)
      last = now
      for (const p of puffs) {
        p.age += p.speed * step
        if (p.age > 1) {
          p.age = 0
          p.x = Math.random()
        }
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      if (visible && !still.matches) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      } else {
        draw()
      }
    }

    const resize = new ResizeObserver(() => {
      // Smoke is soft, so CSS pixels are enough even on dense screens.
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
      draw()
    })
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    resize.observe(canvas)
    inView.observe(canvas)
    still.addEventListener('change', sync)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      inView.disconnect()
      still.removeEventListener('change', sync)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
