'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface FeatureCardProps {
  icon: string
  title: string
  description: string
  index?: number
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-dark/50 to-darker/50 backdrop-blur border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-light mb-3">{title}</h3>
      <p className="text-gray text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}
