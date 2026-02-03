'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { STATS } from '@/utils/constants'

const Counter: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <motion.div className="text-4xl md:text-5xl font-bold text-primary mb-2">
        {value}
      </motion.div>
      <p className="text-gray text-lg">{label}</p>
    </motion.div>
  )
}

export const Statistics = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-secondary/10 border-y border-primary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {STATS.map((stat, idx) => (
            <Counter key={idx} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  )
}
