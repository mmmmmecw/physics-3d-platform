'use client';

import { motion } from 'framer-motion';
import React from 'react';

export interface GlassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  onClick,
  className = '',
  variant = 'primary',
  disabled = false,
  size = 'md',
  type = 'button'
}) => {
  const variantStyles = {
    primary: 'bg-gradient-to-br from-cyan-500/40 to-blue-600/40 border-cyan-400/50 hover:border-cyan-300',
    secondary: 'bg-gradient-to-br from-white/20 to-white/10 border-white/30 hover:border-white/50',
    danger: 'bg-gradient-to-br from-red-500/40 to-pink-600/40 border-red-400/50 hover:border-red-300'
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
        backdrop-blur-md
        rounded-lg
        border
        font-medium
        transition-all
        duration-300
        shadow-lg
        hover:shadow-xl
        disabled:opacity-50
        disabled:cursor-not-allowed
        text-white
      `}
    >
      {children}
    </motion.button>
  );
};

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hover = true,
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -8, boxShadow: '0 20px 50px rgba(0, 200, 255, 0.2)' } : {}}
      className={`
        ${className}
        backdrop-blur-lg
        bg-gradient-to-br
        from-white/20
        to-white/10
        border
        border-white/30
        rounded-2xl
        p-6
        shadow-lg
        transition-all
        duration-300
        hover:border-white/50
      `}
    >
      {children}
    </motion.div>
  );
};

export interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const GlassInput: React.FC<GlassInputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-white/90 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400">
            {icon}
          </div>
        )}
        <input
          className={`
            ${icon ? 'pl-12' : 'pl-4'}
            pr-4
            py-3
            w-full
            bg-white/10
            border
            border-white/30
            backdrop-blur-md
            rounded-lg
            text-white
            placeholder-white/50
            focus:outline-none
            focus:border-cyan-400
            focus:ring-2
            focus:ring-cyan-400/30
            transition-all
            duration-200
            ${error ? 'border-red-400 focus:ring-red-400/30' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-400 text-xs mt-2">{error}</p>
      )}
    </div>
  );
};
