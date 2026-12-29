'use client'

import { useEffect, useRef } from 'react'

export function ElevationField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const section = canvas.parentElement ?? document.body
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let time = 0
    let idleTimer = 0

    const pointer = { x: 0.62, y: 0.46, targetX: 0.62, targetY: 0.46, moving: false }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const lines = 30
      const middle = (lines - 1) / 2
      const spacing = height / (lines + 7)
      const px = pointer.x * width
      const lift = (pointer.y - 0.5) * -110

      for (let i = 0; i < lines; i += 1) {
        const base = height * 0.54 + (i - middle) * spacing
        ctx.beginPath()
        for (let x = -8; x <= width + 8; x += 5) {
          const u = x / width
          const swell =
            Math.sin(u * 6.1 + time * 0.32 + i * 0.24) * (9 + i * 0.85) +
            Math.sin(u * 2.7 - time * 0.2 + i * 0.5) * (15 + i * 0.55)
          const dx = (x - px) / (width * 0.4)
          const ridge = Math.exp(-dx * dx) * (Math.sin(i * 0.55 + time * 0.55) * 5 + lift)
          const y = base + swell + ridge
          if (x === -8) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        const focus = Math.exp(-Math.abs(i - middle) * 0.28)
        const alpha = 0.08 + 0.38 * focus
        ctx.strokeStyle = `rgba(208, 167, 98, ${alpha.toFixed(3)})`
        ctx.lineWidth = i === Math.round(middle) ? 1.5 : 1
        ctx.stroke()
      }
    }

    const tick = () => {
      if (!visible) {
        frame = 0
        return
      }
      time += 0.016
      if (!pointer.moving) {
        pointer.targetX = 0.5 + Math.sin(time * 0.23) * 0.22
        pointer.targetY = 0.46 + Math.sin(time * 0.17) * 0.12
      }
      pointer.x += (pointer.targetX - pointer.x) * 0.055
      pointer.y += (pointer.targetY - pointer.y) * 0.055
      draw()
      frame = window.requestAnimationFrame(tick)
    }

    const resize = () => {
      const rect = section.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reduced) return
      const rect = section.getBoundingClientRect()
      if (event.clientY < rect.top || event.clientY > rect.bottom) return
      pointer.targetX = (event.clientX - rect.left) / Math.max(1, rect.width)
      pointer.targetY = (event.clientY - rect.top) / Math.max(1, rect.height)
      pointer.moving = true
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        pointer.moving = false
      }, 2600)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !frame && !reduced) frame = window.requestAnimationFrame(tick)
      },
      { threshold: 0 },
    )

    resize()
    observer.observe(section)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    if (!reduced) frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(idleTimer)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
