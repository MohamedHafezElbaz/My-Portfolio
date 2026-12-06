import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  index: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}

export function Section({ id, index, title, intro, children, className = '' }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`portfolio-section ${className}`}>
      <div className="section-container">
        <div className="section-heading">
          <p className="section-index"><span>{index}</span><span aria-hidden="true">/</span>{title}</p>
          <div>
            <h2 id={`${id}-title`} key={title} className="section-title" data-motion-text>{title}</h2>
            {intro && <p key={intro} className="section-intro" data-motion-text>{intro}</p>}
          </div>
        </div>
        <div className="section-content">{children}</div>
      </div>
    </section>
  )
}
