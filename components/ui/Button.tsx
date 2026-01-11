'use client'

import clsx from 'clsx'
import React from 'react'

type ButtonProps = {
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'google' | 'facebook' | 'github'
  onClick?: () => void
} & React.ButtonHTMLAttributes<HTMLButtonElement>

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'default',
  onClick,
  className,
  ...props
}) => {
  const baseClasses =
    'cursor-pointer px-4 py-2 rounded-md font-semibold transition-colors duration-200 w-full md:w-auto flex items-center justify-center gap-2'

  const variantClasses = clsx({
    'bg-green-600 text-white hover:bg-green-700': variant === 'default',
    'bg-transparent text-black border border-gray-500 text-gray-700 hover:bg-gray-100': variant === 'outline',
    'bg-white text-black hover:bg-red-700': variant === 'google',
    'bg-white text-black hover:bg-blue-700': variant === 'facebook',
    'bg-gray-800 text-white hover:bg-gray-900': variant === 'github',
  })

  return (
    <button className={clsx(baseClasses, variantClasses, className)} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

export default Button
