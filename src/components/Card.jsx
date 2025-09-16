import { clsx } from 'clsx'

export default function Card({ 
  variant = 'default', 
  className, 
  children, 
  onClick,
  ...props 
}) {
  const isClickable = !!onClick

  return (
    <div
      className={clsx(
        'rounded-lg border border-dark-border bg-dark-surface shadow-card',
        variant === 'media' && 'overflow-hidden',
        isClickable && 'cursor-pointer hover:bg-dark-border/50 transition-colors duration-150',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}