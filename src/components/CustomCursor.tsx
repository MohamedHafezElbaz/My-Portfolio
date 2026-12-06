import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import type { Language } from '../data/content'

type CustomCursorProps = { language: Language }

export function CustomCursor({ language }: CustomCursorProps) {
  const cursorRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const cursor = cursorRef.current
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!cursor || !finePointer.matches || reduceMotion.matches) return

    const label = cursor.querySelector<HTMLElement>('[data-cursor-text]')
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.16, ease: 'power3.out' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.16, ease: 'power3.out' })

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      xTo(event.clientX)
      yTo(event.clientY)
      cursor.dataset.visible = 'true'
    }

    const handleOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor], a, button') : null
      const state = target?.dataset.cursor ?? (target?.matches('a, button') ? 'link' : 'default')
      cursor.dataset.state = state
      if (label) label.textContent = state === 'view'
        ? language === 'ar' ? 'عرض' : 'VIEW'
        : state === 'link'
          ? language === 'ar' ? 'انتقال' : 'GO'
          : ''
    }

    const handleOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) cursor.dataset.visible = 'false'
      if (event.relatedTarget instanceof Element && event.target instanceof Element) {
        const previous = event.target.closest('[data-cursor], a, button')
        const next = event.relatedTarget.closest('[data-cursor], a, button')
        if (previous && previous !== next) {
          cursor.dataset.state = 'default'
          if (label) label.textContent = ''
        }
      }
    }

    document.documentElement.classList.add('custom-pointer')
    document.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerover', handleOver, { passive: true })
    document.addEventListener('pointerout', handleOut, { passive: true })

    return () => {
      document.documentElement.classList.remove('custom-pointer')
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerover', handleOver)
      document.removeEventListener('pointerout', handleOut)
    }
  }, { dependencies: [language], revertOnUpdate: true })

  return (
    <span ref={cursorRef} className="custom-cursor" aria-hidden="true" data-state="default" data-visible="false">
      <span className="custom-cursor-dot" />
      <span className="custom-cursor-ring"><span data-cursor-text /></span>
    </span>
  )
}
