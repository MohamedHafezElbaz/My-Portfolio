type MotionLinkProps = {
  href: string
  label: string
  className: string
  icon?: string
  heroEnter?: string
}

export function MotionLink({ href, label, className, icon, heroEnter }: MotionLinkProps) {
  return (
    <a
      href={href}
      className={`button ${className}`}
      aria-label={label}
      data-magnetic
      {...(heroEnter ? { 'data-hero-enter': heroEnter } : {})}
    >
      <span className="button-fill" aria-hidden="true" />
      <span className="button-label-window" aria-hidden="true">
        <span className="button-label-text">{label}</span>
      </span>
      {icon && <span className="button-icon" aria-hidden="true">{icon}</span>}
    </a>
  )
}
