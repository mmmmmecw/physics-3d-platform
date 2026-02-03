'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/common/Button'

export default function MaterialsPage() {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-dark to-darker">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">المواد التعليمية</span>
          </h1>
          <p className="text-xl text-gray max-w-2xl mx-auto">
            حمّل الملاحظات والملفات وأوراق العمل
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '📄', title: 'ملاحظات الفصول', desc: '32 ملف' },
            { icon: '📊', title: 'أوراق العمل', desc: '24 ملف' },
            { icon: '📚', title: 'ملفات الامتحانات', desc: '16 ملف' },
            { icon: '📖', title: 'الكتب المرجعية', desc: '8 ملفات' },
            { icon: '📝', title: 'الحل النموذجي', desc: '20 ملف' },
            { icon: '🎯', title: 'تمارين إضافية', desc: '40 ملف' },
          ].map((resource, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gradient-to-br from-dark to-darker border border-primary/20 rounded-lg p-8 hover:border-primary/50 transition-all text-center group"
            >
              <div className="text-5xl mb-4">{resource.icon}</div>
              <h3 className="text-xl font-bold text-light mb-2 group-hover:text-primary transition">
                {resource.title}
              </h3>
              <p className="text-gray mb-6">{resource.desc}</p>
              <Button variant="outline" size="sm">
                حمّل الآن
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
