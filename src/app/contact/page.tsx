'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/common/Button'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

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
            <span className="gradient-text">تواصل معنا</span>
          </h1>
          <p className="text-xl text-gray">
            هل لديك استفسار؟ نحن هنا للمساعدة
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-light mb-2 font-semibold">الاسم</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-darker border border-primary/30 text-light rounded-lg px-4 py-3 focus:border-primary outline-none transition"
                placeholder="أدخل اسمك"
              />
            </div>

            <div>
              <label className="block text-light mb-2 font-semibold">البريد الإلكتروني</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-darker border border-primary/30 text-light rounded-lg px-4 py-3 focus:border-primary outline-none transition"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-light mb-2 font-semibold">الموضوع</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-darker border border-primary/30 text-light rounded-lg px-4 py-3 focus:border-primary outline-none transition"
                placeholder="موضوع الرسالة"
              />
            </div>

            <div>
              <label className="block text-light mb-2 font-semibold">الرسالة</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full bg-darker border border-primary/30 text-light rounded-lg px-4 py-3 focus:border-primary outline-none transition resize-none"
                placeholder="أكتب رسالتك هنا..."
              />
            </div>

            <Button size="lg">إرسال الرسالة</Button>
          </form>

          {/* Contact Info */}
          <div className="space-y-8">
            {[
              {
                icon: '📧',
                title: 'البريد الإلكتروني',
                content: 'contact@physics.edu',
              },
              {
                icon: '📱',
                title: 'الهاتف',
                content: '+20 123 456 7890',
              },
              {
                icon: '📍',
                title: 'العنوان',
                content: 'القاهرة، مصر',
              },
              {
                icon: '🕐',
                title: 'ساعات العمل',
                content: 'السبت - الخميس: 9:00 - 18:00',
              },
            ].map((info, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-dark/50 to-darker/50 border border-primary/20 rounded-lg p-6"
              >
                <div className="text-3xl mb-3">{info.icon}</div>
                <h3 className="font-semibold text-light mb-2">{info.title}</h3>
                <p className="text-gray">{info.content}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
