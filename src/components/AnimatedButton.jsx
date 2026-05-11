import React from 'react'

const AnimatedButton = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false
}) => {
  const baseClasses = 'font-bold rounded-2xl cursor-pointer transition-all duration-300 transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 will-change-transform'

  const variants = {
    primary: 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-neu-soft hover:shadow-neu-float focus-visible:ring-emerald-500/50',
    secondary: 'bg-blue-500 text-white hover:bg-blue-600 shadow-neu-soft hover:shadow-neu-float focus-visible:ring-blue-500/50',
    accent: 'bg-orange-500 text-white hover:bg-orange-600 shadow-neu-soft hover:shadow-neu-float focus-visible:ring-orange-500/50',
    outline: 'border-2 border-textDark/20 text-textDark hover:border-textDark/40 hover:bg-white/80 bg-white shadow-neu-soft hover:shadow-neu-float focus-visible:ring-textDark/30'
  }

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-9 py-4.5 text-lg',
    xl: 'px-11 py-5 text-xl'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {children}
    </button>
  )
}

export default AnimatedButton
