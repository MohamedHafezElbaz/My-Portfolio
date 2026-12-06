import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

type HeroPortraitProps = {
  alt: string
  role: string
}

export function HeroPortrait({ alt, role }: HeroPortraitProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const scene = sceneRef.current
    const floatLayer = floatRef.current
    const tiltLayer = tiltRef.current
    if (!scene || !floatLayer || !tiltLayer) return

    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      const grain = tiltLayer.querySelector<HTMLElement>('.portrait-grain')
      const lightPosition = { x: 50, y: 22 }
      const updateLight = () => {
        grain?.style.setProperty('--light-x', `${lightPosition.x}%`)
        grain?.style.setProperty('--light-y', `${lightPosition.y}%`)
      }

      const tilt = { x: 0, y: 0 }
      const updateTilt = () => {
        tiltLayer.style.setProperty('--tilt-x', `${tilt.x}deg`)
        tiltLayer.style.setProperty('--tilt-y', `${tilt.y}deg`)
      }
      const float = gsap.fromTo(floatLayer, { y: 0 }, {
        y: finePointer ? -24 : -9,
        duration: finePointer ? 3.2 : 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      const lightSweep = gsap.to(lightPosition, {
        x: 74,
        y: 68,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        onUpdate: updateLight,
      })
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          float.play()
          if (!scene.matches(':hover')) lightSweep.play()
        } else {
          float.pause()
          lightSweep.pause()
        }
      }, { rootMargin: '80px' })
      visibilityObserver.observe(scene)

      if (!finePointer) return () => {
        visibilityObserver.disconnect()
        float.kill()
        lightSweep.kill()
      }

      const rotateXTo = gsap.quickTo(tilt, 'x', { duration: 0.62, ease: 'power3.out', onUpdate: updateTilt })
      const rotateYTo = gsap.quickTo(tilt, 'y', { duration: 0.62, ease: 'power3.out', onUpdate: updateTilt })
      const lightXTo = gsap.quickTo(lightPosition, 'x', {
        duration: 0.8,
        ease: 'power2.out',
        onUpdate: updateLight,
      })
      const lightYTo = gsap.quickTo(lightPosition, 'y', {
        duration: 0.8,
        ease: 'power2.out',
        onUpdate: updateLight,
      })
      let resumeLight: gsap.core.Tween | null = null
      let pointerInside = false

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        const rect = scene.getBoundingClientRect()
        const inside = event.clientX >= rect.left && event.clientX <= rect.right
          && event.clientY >= rect.top && event.clientY <= rect.bottom
        if (!inside) {
          if (pointerInside) {
            pointerInside = false
            resetTilt()
          }
          return
        }

        pointerInside = true
        resumeLight?.kill()
        resumeLight = null
        lightSweep.pause()
        const horizontal = (event.clientX - rect.left) / rect.width - 0.5
        const vertical = (event.clientY - rect.top) / rect.height - 0.5
        rotateXTo(-vertical * 32)
        rotateYTo(horizontal * 36)
        lightXTo(50 + horizontal * 38)
        lightYTo(22 + vertical * 42)
      }

      const resetTilt = () => {
        rotateXTo(0)
        rotateYTo(0)
        lightXTo(50)
        lightYTo(22)
        resumeLight = gsap.delayedCall(0.85, () => lightSweep.play())
      }
      document.addEventListener('pointermove', handlePointerMove, { passive: true })

      return () => {
        visibilityObserver.disconnect()
        document.removeEventListener('pointermove', handlePointerMove)
        resumeLight?.kill()
      }
    })

    return () => motion.revert()
  }, { scope: sceneRef, dependencies: [], revertOnUpdate: true })

  return (
    <figure className="hero-portrait" data-reveal>
      <div ref={sceneRef} className="portrait-scene" data-cursor="view">
        <div ref={floatRef} className="portrait-float-motion">
          <div ref={tiltRef} className="portrait-tilt-motion">
            <div className="portrait-card">
              <img
                src="./images/mohamed-hafez-profile.jpeg"
                alt={alt}
                width="896"
                height="1344"
                fetchPriority="high"
              />
              <span className="portrait-grain" aria-hidden="true" />
              <span className="portrait-serial" aria-hidden="true">MHE / 01</span>
              <div className="portrait-caption">
                <span>{role}</span>
                <strong>Mohamed Hafez Elbaz</strong>
              </div>
            </div>
          </div>
        </div>
        <span className="portrait-float portrait-float--stack" aria-hidden="true">React.js <b>·</b> TypeScript</span>
        <span className="portrait-float portrait-float--index" aria-hidden="true">01 / 03</span>
      </div>
      <figcaption className="portrait-caption-note">
        <span className="portrait-note-line" aria-hidden="true" />
        <span>{role}</span>
      </figcaption>
    </figure>
  )
}
