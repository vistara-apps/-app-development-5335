import { clsx } from 'clsx'

const variants = {
  primary: 'bg-primary hover:bg-primary/90 text-white',
  secondary: 'bg-dark-surface hover:bg-dark-border text-dark-text border border-dark-border',
  outline: 'border border-dark-border hover:bg-dark-surface text-dark-text',
  destructive: 'bg-red-600 hover:bg-red-700 text-white',
  ghost: 'hover:bg-dark-surface text-dark-text',
  accent: 'bg-accent hover:bg-accent/90 text-white'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

export default function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  disabled,
  ...props 
}) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150',
        'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-dark-bg',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}