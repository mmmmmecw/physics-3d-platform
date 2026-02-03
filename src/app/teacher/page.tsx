'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function TeacherPage() {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-dark to-darker">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">عن المدرس</span>
          </h1>
        </motion.div>

        {/* Teacher Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-dark/50 to-darker/50 border border-primary/20 rounded-lg p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Photo */}
            <div className="flex justify-center items-start">
              <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-primary to-secondary p-1">
                <div className="w-full h-full bg-darker rounded-lg flex items-center justify-center text-6xl">
                  👨‍🏫
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-light mb-2">الأستاذ / أحمد محمد</h2>
              <p className="text-primary font-semibold mb-6">مدرس فيزياء - 15 سنة خبرة</p>

              <div className="space-y-4 text-gray">
                <p>
                  متخصص في تعليم الفيزياء للمرحلة الثانوية العامة مع التركيز على الفهم العميق والتطبيقات العملية.
                </p>
                <p>
                  حاصل على درجة الماجستير في الفيزياء التطبيقية من جامعة القاهرة، وقد ساعد آلاف الطلاب على تحقيق نتائج متميزة.
                </p>
                <p>
                  أؤمن بأن الفيزياء ليست مادة معقدة، بل هي تطبيق عملي لقوانين الطبيعة التي نراها حولنا يومياً.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-primary/20">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">5000+</div>
                  <p className="text-sm text-gray">طالب تم تدريسهم</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <p className="text-sm text-gray">معدل النجاح</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.9★</div>
                  <p className="text-sm text-gray">التقييم</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-light mb-4">تواصل معي</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="mailto:teacher@physics.edu" className="text-primary hover:text-secondary transition">
              📧 teacher@physics.edu
            </a>
            <a href="tel:+201234567890" className="text-primary hover:text-secondary transition">
              📱 +20 123 456 7890
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
