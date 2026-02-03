'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { label: 'الرئيسية', href: '/' },
    { label: 'المراجعة', href: '/revision' },
    { label: 'المختبر', href: '/lab' },
    { label: 'المكتبة', href: '/library' },
    { label: 'المواد', href: '/materials' },
    { label: 'التواصل', href: '/contact' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-dark to-transparent backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="text-3xl">⚛️</div>
            <span className="text-xl font-bold gradient-text">الفيزياء</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="text-light hover:text-primary transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-primary text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-darker border-t border-primary/20 py-4"
          >
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="block py-2 px-4 text-light hover:text-primary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  )
}
