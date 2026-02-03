'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/common/Button'

export const CTA = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-xl p-12 text-center"
        >
          <h2 className="text-4xl font-bold text-light mb-4">ابدأ رحلتك التعليمية الآن</h2>
          <p className="text-gray text-lg mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف الطلاب الذين يتعلمون الفيزياء بطريقة حديثة وتفاعلية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/revision" size="lg">
              ابدأ المراجعة
            </Button>
            <Button href="/lab" variant="outline" size="lg">
              استكشف المختبر
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
