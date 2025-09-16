import { clsx } from 'clsx'

export default function Input({ 
  variant = 'default', 
  className, 
  icon: Icon,
  ...props 
}) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary">
          <Icon size={16} />
        </div>
      )}
      <input
        className={clsx(
          'w-full rounded-lg border border-dark-border bg-dark-surface px-3 py-2 text-sm',
          'text-dark-text placeholder:text-dark-text-secondary',
          'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          Icon && 'pl-9',
          className
        )}
        {...props}
      />
    </div>
  )
}