import { useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { navigationIds, type Language } from '../data/content'

gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger, SplitText)
const portfolioEase = CustomEase.create('portfolioFlow', 'M0,0 C0.16,1 0.3,1 1,1')

export function useMotionEffects(language: Language) {
  useGSAP(() => {
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const cleanups: Array<() => void> = []
      const splitInstances: SplitText[] = []

      document.querySelectorAll<HTMLElement>('[data-motion-text], .hero-title, .section-title, .section-intro').forEach((element) => {
        const isHero = element.id === 'hero-title'
        const split = SplitText.create(element, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          aria: 'auto',
          onSplit: (instance) => gsap.from(instance.lines, {
            yPercent: 112,
            duration: isHero ? 1.05 : 0.88,
            stagger: isHero ? 0.1 : 0.055,
            delay: isHero ? 0.12 : 0,
            ease: portfolioEase,
            scrollTrigger: isHero ? undefined : {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          }),
        })
        splitInstances.push(split)
      })

      gsap.from('.hero-copy [data-hero-enter]:not(#hero-title):not(.hero-intro)', {
        y: 24,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.82,
        ease: portfolioEase,
        delay: 0.16,
      })
      gsap.from('.hero-portrait', {
        autoAlpha: 0,
        scale: 0.9,
        rotateY: -8,
        y: 20,
        duration: 1.1,
        ease: portfolioEase,
        delay: 0.25,
      })

      ScrollTrigger.batch('[data-reveal]:not(.hero-portrait)', {
        start: 'top 88%',
        once: true,
        onEnter: (elements) => gsap.to(elements, {
          autoAlpha: 1,
          y: 0,
          duration: 0.82,
          stagger: 0.1,
          ease: portfolioEase,
          overwrite: true,
        }),
      })

      document.querySelectorAll<HTMLElement>('[data-card-group]').forEach((group) => {
        const cards = Array.from(group.querySelectorAll<HTMLElement>(':scope > [data-motion-card]'))
        const motionLayers = cards.map((card) => card.firstElementChild as HTMLElement | null).filter((layer): layer is HTMLElement => layer !== null)
        if (cards.length < 2 || motionLayers.length !== cards.length) return

        const groupType = group.dataset.cardGroup
        const compact = window.matchMedia('(max-width: 640px)').matches
        cards.forEach((card, index) => { card.style.zIndex = String(cards.length - index) })

        const scatterFor = (index: number) => {
          if (compact) return { xPercent: 0, y: index % 2 ? -14 : 18, rotation: index % 2 ? 1.2 : -1.2 }
          if (groupType === 'projects') {
            const offsets = [
              { xPercent: -5, y: 22, rotation: -3.2 },
              { xPercent: 28, y: -168, rotation: 3.8 },
              { xPercent: -28, y: -142, rotation: -2.8 },
            ]
            return offsets[index % offsets.length]
          }
          if (groupType === 'services') {
            const column = index % 3
            return { xPercent: (1 - column) * 36, y: index < 3 ? 40 : -44, rotation: index % 2 ? 3.3 : -3.3 }
          }
          return { xPercent: index % 2 ? -30 : 30, y: index % 2 ? -44 : 48, rotation: index % 2 ? 3.2 : -3.2 }
        }

        gsap.from(motionLayers, {
          xPercent: (index) => scatterFor(index).xPercent,
          y: (index) => scatterFor(index).y,
          rotation: (index) => scatterFor(index).rotation,
          scale: 0.94,
          transformOrigin: '50% 50%',
          stagger: { each: 0.035, from: 'center' },
          duration: 1.05,
          ease: portfolioEase,
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
            invalidateOnRefresh: true,
          },
        })
      })

      gsap.utils.toArray<HTMLImageElement>('.project-preview img').forEach((image) => {
        gsap.fromTo(image, { scale: 1.1, yPercent: -3 }, {
          scale: 1,
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: image.closest('.project-preview'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      })

      document.querySelectorAll<HTMLElement>('.main-nav a').forEach((link) => {
        const label = link.querySelector<HTMLElement>('.nav-label-text')
        if (!label) return
        const split = SplitText.create(label, { type: 'chars', mask: 'chars', aria: 'auto', charsClass: 'split-char' })
        splitInstances.push(split)
        const roll = gsap.timeline({ paused: true })
          .to(split.chars, {
            yPercent: -110,
            rotationX: 85,
            autoAlpha: 0,
            duration: 0.18,
            stagger: { each: 0.012, from: 'start' },
            ease: 'power2.in',
          })
          .set(split.chars, { yPercent: 110, rotationX: -85 })
          .to(split.chars, {
            yPercent: 0,
            rotationX: 0,
            autoAlpha: 1,
            duration: 0.28,
            stagger: { each: 0.016, from: 'start' },
            ease: portfolioEase,
          })
        const enter = () => roll.play()
        const leave = () => { if (!link.matches(':focus-within')) roll.reverse() }
        const blur = (event: FocusEvent) => {
          if (!(event.relatedTarget instanceof Node) || !link.contains(event.relatedTarget)) roll.reverse()
        }
        link.addEventListener('pointerenter', enter, { passive: true })
        link.addEventListener('pointerleave', leave, { passive: true })
        link.addEventListener('focus', enter)
        link.addEventListener('blur', blur)
        cleanups.push(() => {
          link.removeEventListener('pointerenter', enter)
          link.removeEventListener('pointerleave', leave)
          link.removeEventListener('focus', enter)
          link.removeEventListener('blur', blur)
        })
      })

      document.querySelectorAll<HTMLElement>('.button[data-magnetic]').forEach((button) => {
        const fill = button.querySelector<HTMLElement>('.button-fill')
        const label = button.querySelector<HTMLElement>('.button-label-text')
        const icon = button.querySelector<HTMLElement>('.button-icon')
        if (!fill || !label) return
        const labelSplit = SplitText.create(label, { type: 'chars', mask: 'chars', aria: 'auto', charsClass: 'split-char' })
        splitInstances.push(labelSplit)

        const hover = gsap.timeline({ paused: true })
          .set(fill, { xPercent: -50, yPercent: -50, scale: 0 })
          .to(fill, { scale: 1, duration: 0.68, ease: portfolioEase }, 0)
          .to(labelSplit.chars, {
            yPercent: -110,
            rotationX: 85,
            autoAlpha: 0,
            color: getComputedStyle(button).getPropertyValue('--button-fill-text').trim(),
            duration: 0.18,
            stagger: { each: 0.012, from: 'start' },
            ease: 'power2.in',
          }, 0.02)
          .set(labelSplit.chars, { yPercent: 110, rotationX: -85 })
          .to(labelSplit.chars, {
            yPercent: 0,
            rotationX: 0,
            autoAlpha: 1,
            duration: 0.28,
            stagger: { each: 0.016, from: 'start' },
            ease: portfolioEase,
          })
        if (icon) hover.to(icon, { x: document.documentElement.dir === 'rtl' ? -4 : 4, rotate: 45, duration: 0.4, ease: portfolioEase }, 0.02)

        const move = (event: PointerEvent) => {
          const bounds = button.getBoundingClientRect()
          button.style.setProperty('--fill-x', `${event.clientX - bounds.left}px`)
          button.style.setProperty('--fill-y', `${event.clientY - bounds.top}px`)
        }
        const enter = () => hover.play()
        const leave = () => { if (!button.matches(':focus-within')) hover.reverse() }
        const blur = (event: FocusEvent) => {
          if (!(event.relatedTarget instanceof Node) || !button.contains(event.relatedTarget)) hover.reverse()
        }
        button.addEventListener('pointermove', move, { passive: true })
        button.addEventListener('pointerenter', enter, { passive: true })
        button.addEventListener('pointerleave', leave, { passive: true })
        button.addEventListener('focus', enter)
        button.addEventListener('blur', blur)
        cleanups.push(() => {
          button.removeEventListener('pointermove', move)
          button.removeEventListener('pointerenter', enter)
          button.removeEventListener('pointerleave', leave)
          button.removeEventListener('focus', enter)
          button.removeEventListener('blur', blur)
        })
      })

      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      if (finePointer) {
        document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((button) => {
          const xTo = gsap.quickTo(button, 'x', { duration: 0.34, ease: portfolioEase })
          const yTo = gsap.quickTo(button, 'y', { duration: 0.34, ease: portfolioEase })
          const move = (event: PointerEvent) => {
            const bounds = button.getBoundingClientRect()
            xTo(((event.clientX - bounds.left) / bounds.width - 0.5) * 8)
            yTo(((event.clientY - bounds.top) / bounds.height - 0.5) * 6)
          }
          const reset = () => { xTo(0); yTo(0) }
          button.addEventListener('pointermove', move, { passive: true })
          button.addEventListener('pointerleave', reset, { passive: true })
          cleanups.push(() => {
            button.removeEventListener('pointermove', move)
            button.removeEventListener('pointerleave', reset)
          })
        })
      }

      return () => {
        cleanups.forEach((cleanup) => cleanup())
        splitInstances.forEach((split) => split.revert())
      }
    })

    return () => motion.revert()
  }, { dependencies: [language], revertOnUpdate: true })

  useEffect(() => {
    const activateCard = (group: HTMLElement, selected: HTMLElement | null) => {
      const cards = Array.from(group.querySelectorAll<HTMLElement>(':scope > [data-motion-card]'))
      const current = group.dataset.activeCard
      const next = selected ? String(cards.indexOf(selected)) : undefined
      if (current === next) return

      cards.forEach((card) => card.removeAttribute('data-card-active'))
      if (selected && next !== undefined) selected.dataset.cardActive = 'true'
      if (next !== undefined) group.dataset.activeCard = next
      else delete group.dataset.activeCard
    }

    const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-card-group]'))
    const cleanup: Array<() => void> = []

    for (const group of groups) {
      let touchStart: { pointerId: number; x: number; y: number } | null = null
      const cardFrom = (target: EventTarget | null) => target instanceof Element
        ? target.closest<HTMLElement>('[data-motion-card]')
        : null

      const pointerOver = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
        const card = cardFrom(event.target)
        if (card && group.contains(card)) activateCard(group, card)
      }
      const pointerOut = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        const card = cardFrom(event.target)
        const next = cardFrom(event.relatedTarget)
        if (card && card !== next && (!next || !group.contains(next)) && !group.matches(':focus-within')) activateCard(group, null)
        else if (next && next !== card && group.contains(next)) activateCard(group, next)
      }
      const focusIn = (event: FocusEvent) => {
        const card = cardFrom(event.target)
        if (card) activateCard(group, card)
      }
      const focusOut = (event: FocusEvent) => {
        const next = cardFrom(event.relatedTarget)
        if (next) activateCard(group, next)
        else if (!(event.relatedTarget instanceof Node) || !group.contains(event.relatedTarget)) activateCard(group, null)
      }
      const touchStartHandler = (event: PointerEvent) => {
        if (event.pointerType === 'touch' || event.pointerType === 'pen') {
          touchStart = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
        }
      }
      const touchEnd = (event: PointerEvent) => {
        const start = touchStart
        touchStart = null
        if (!start || start.pointerId !== event.pointerId || (event.pointerType !== 'touch' && event.pointerType !== 'pen')) return
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 12) return
        const card = cardFrom(event.target)
        if (!card || !group.contains(card) || (event.target instanceof Element && event.target.closest('a, button'))) return
        const cardIndex = Array.from(group.querySelectorAll<HTMLElement>(':scope > [data-motion-card]')).indexOf(card)
        activateCard(group, group.dataset.activeCard === String(cardIndex) ? null : card)
      }
      const touchCancel = () => { touchStart = null }

      group.addEventListener('pointerover', pointerOver, { passive: true })
      group.addEventListener('pointerout', pointerOut, { passive: true })
      group.addEventListener('focusin', focusIn)
      group.addEventListener('focusout', focusOut)
      group.addEventListener('pointerdown', touchStartHandler, { passive: true })
      group.addEventListener('pointerup', touchEnd, { passive: true })
      group.addEventListener('pointercancel', touchCancel, { passive: true })
      cleanup.push(() => {
        group.removeEventListener('pointerover', pointerOver)
        group.removeEventListener('pointerout', pointerOut)
        group.removeEventListener('focusin', focusIn)
        group.removeEventListener('focusout', focusOut)
        group.removeEventListener('pointerdown', touchStartHandler)
        group.removeEventListener('pointerup', touchEnd)
        group.removeEventListener('pointercancel', touchCancel)
      })
    }

    return () => cleanup.forEach((remove) => remove())
  }, [language])

  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.main-nav a[href^="#"]'))
    const sectionObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          const active = entries
            .filter((entry) => entry.isIntersecting)
            .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
          if (!active) return

          for (const link of navLinks) {
            if (link.hash === `#${active.target.id}`) link.setAttribute('aria-current', 'location')
            else link.removeAttribute('aria-current')
          }
        }, { threshold: [0.1, 0.35, 0.65], rootMargin: '-22% 0px -58% 0px' })
      : undefined

    for (const id of navigationIds) {
      const section = document.getElementById(id)
      if (section) sectionObserver?.observe(section)
    }
    return () => sectionObserver?.disconnect()
  }, [])
}
