'use client'

import React from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Button } from '@/components/common/Button'

const PhysicsLab = dynamic(() => import('@/components/3d/PhysicsLab').then(m => ({ default: m.PhysicsLab })), {
  ssr: false,
  loading: () => <div className="w-full h-screen bg-gradient-to-b from-dark to-darker" />,
})

export default function LabPage() {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-dark to-darker">
      <div className="max-w-7xl mx-auto mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">المختبر التفاعلي</span>
          </h1>
          <p className="text-xl text-gray max-w-2xl mx-auto">
            استكشف الظواهر الفيزيائية من خلال محاكاة تفاعلية ثلاثية الأبعاد
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto"
      >
        <div className="rounded-lg overflow-hidden border border-primary/20 h-96 bg-darker">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl mb-4">⚛️</p>
              <p className="text-light font-semibold">المختبر التفاعلي قيد الإنشاء</p>
              <p className="text-gray mt-2">سيتم تفعيله قريباً</p>
            </div>
          </div>
        </div>

        {/* Experiments Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-dark to-darker border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all"
          >
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-light mb-2">المجالات الكهربية</h3>
            <p className="text-gray mb-4">استكشف كيفية تفاعل الشحنات الكهربية</p>
            <Button variant="outline">احدث تجربة</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-dark to-darker border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all"
          >
            <div className="text-4xl mb-4">🧲</div>
            <h3 className="text-xl font-bold text-light mb-2">المجالات المغناطيسية</h3>
            <p className="text-gray mb-4">فهم السلوك المغناطيسي للمواد</p>
            <Button variant="outline">احدث تجربة</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-dark to-darker border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all"
          >
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-xl font-bold text-light mb-2">الموجات الضوئية</h3>
            <p className="text-gray mb-4">تعلم عن خصائص الضوء والعدسات</p>
            <Button variant="outline">احدث تجربة</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-dark to-darker border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-all"
          >
            <div className="text-4xl mb-4">⚛️</div>
            <h3 className="text-xl font-bold text-light mb-2">الفيزياء النووية</h3>
            <p className="text-gray mb-4">استكشف العالم الذري والنووي</p>
            <Button variant="outline">احدث تجربة</Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
