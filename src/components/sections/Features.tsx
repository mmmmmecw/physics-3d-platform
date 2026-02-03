'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FeatureCard } from '@/components/cards/FeatureCard'
import { FEATURES } from '@/utils/constants'

export const Features = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">المميزات الرئيسية</span>
          </h2>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            منصتنا توفر كل ما تحتاجه لفهم الفيزياء بشكل عميق وفعال
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature, idx) => (
            <FeatureCard
              key={idx}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
