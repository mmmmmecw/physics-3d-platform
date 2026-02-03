'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassButton, GlassInput, GlassCard } from '@/components/glass/GlassComponents';
import axios from 'axios';
import toast from '@/utils/toast';

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    governorate: '',
    phone: '',
    parentPhone: ''
  });

  const governorates = [
    'القاهرة',
    'الإسكندرية',
    'الجيزة',
    'الشرقية',
    'المنوفية',
    'الدقهلية',
    'كفر الشيخ',
    'الغربية',
    'المنيا',
    'بني سويف',
    'الفيوم',
    'الإسماعيلية',
    'بورسعيد',
    'السويس',
    'شمال سيناء',
    'جنوب سيناء',
    'الأقصر',
    'أسوان',
    'قنا',
    'سوهاج',
    'أسيوط'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.governorate || !formData.phone || !formData.parentPhone) {
      toast.error('جميع الحقول مطلوبة');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        '/api/auth/profile',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Update user data in localStorage
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      toast.success('تم حفظ بيانات الملف الشخصي بنجاح!');
      router.push('/dashboard');
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'حدث خطأ في حفظ البيانات';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-8">
      {/* Gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl transform translate-y-1/2"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">إكمال الملف الشخصي</h1>
          <p className="text-white/70">أدخل بيانات الملف الشخصي لإتمام التسجيل</p>
        </motion.div>

        {/* Info Card with Promotion */}
        <motion.div variants={itemVariants} className="mb-6">
          <GlassCard hover={false}>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg border border-yellow-500/30">
                <span className="text-2xl">🎁</span>
                <div>
                  <p className="text-white font-bold">عرض خاص:</p>
                  <p className="text-yellow-300">كتاب زويل - الآن بخصم <span className="font-bold text-xl">30%</span></p>
                  <p className="text-white/70 text-sm mt-1">اطلب الآن واستقبل الكتاب مع مختصرات دراسية مجانية</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Profile Form */}
        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <motion.div variants={itemVariants}>
              <GlassInput
                type="text"
                label="الاسم الكامل"
                placeholder="مثال: محمد أحمد علي"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </motion.div>

            {/* Governorate */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-medium mb-2">المحافظة</label>
              <select
                value={formData.governorate}
                onChange={(e) => setFormData({ ...formData, governorate: e.target.value })}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-cyan-400/50 transition-all"
              >
                <option value="">اختر المحافظة</option>
                {governorates.map((gov) => (
                  <option key={gov} value={gov} className="bg-slate-900 text-white">
                    {gov}
                  </option>
                ))}
              </select>
            </motion.div>

            {/* Student Phone */}
            <motion.div variants={itemVariants}>
              <GlassInput
                type="tel"
                label="رقم التليفون (الطالب)"
                placeholder="01012345678"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </motion.div>

            {/* Parent Phone */}
            <motion.div variants={itemVariants}>
              <GlassInput
                type="tel"
                label="رقم التليفون (ولي الأمر)"
                placeholder="01012345678"
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <GlassButton
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full"
              >
                {loading ? 'جاري الحفظ...' : 'حفظ وإكمال'}
              </GlassButton>
            </motion.div>
          </form>
        </GlassCard>

        {/* Footer */}
        <motion.div variants={itemVariants} className="mt-6 text-center text-white/60 text-xs">
          <p>✓ بياناتك آمنة وسرية تماماً</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
