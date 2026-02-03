'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'accent'
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  className = '',
}) => {
  const variantClasses = {
    primary: 'bg-primary/20 text-primary border-primary/50',
    secondary: 'bg-secondary/20 text-secondary border-secondary/50',
    accent: 'bg-accent/20 text-accent border-accent/50',
  }

  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${variantClasses[variant]} ${className}`}
    >
      {children}
    </motion.span>
  )
}
