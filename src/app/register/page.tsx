'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassButton, GlassInput, GlassCard } from '@/components/glass/GlassComponents';
import { validateEgyptianPhone } from '@/utils/phoneValidator';
import axios from 'axios';
import toast from '@/utils/toast';

export default function RegisterPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
    // استخراج الكود من sessionStorage
    const activationCode = sessionStorage.getItem('activationCode');
    if (!activationCode) {
      toast.error('يجب إدخال رمز تفعيل أولاً');
      router.push('/activate');
      return;
    }
    setCode(activationCode);
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate inputs
    if (!name.trim()) {
      setError('الاسم مطلوب');
      return;
    }

    // Validate phone
    const phoneValidation = validateEgyptianPhone(phone);
    if (!phoneValidation.valid) {
      setPhoneError(phoneValidation.error || 'رقم الهاتف غير صحيح');
      return;
    }

    setLoading(true);
    try {
      // أنشئ حساب جديد أولاً
      const registerResponse = await axios.post('/api/auth/register', {
        name,
        phone: phoneValidation.normalized
      });

      const token = registerResponse.data.token;
      const user = registerResponse.data.user;

      // احفظ التوكن والمستخدم
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      document.cookie = `token=${token}; path=/; max-age=2592000`;

      // الآن فعّل الكود
      const activateResponse = await axios.post(
        '/api/auth/activate',
        { code, phone: phoneValidation.normalized },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (activateResponse.data.user) {
        // تحديث التوكن و المستخدم بعد التفعيل
        localStorage.setItem('token', activateResponse.data.token);
        localStorage.setItem('user', JSON.stringify(activateResponse.data.user));
        document.cookie = `token=${activateResponse.data.token}; path=/; max-age=2592000`;
      }

      // احذف الكود من sessionStorage
      sessionStorage.removeItem('activationCode');

      toast.success('تم التسجيل والتفعيل بنجاح!');
      router.push('/dashboard');
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'حدث خطأ في التسجيل';
      setError(errorMsg);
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
        staggerChildren: 0.2,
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      {/* Gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl transform translate-y-1/2"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">أنشئ حسابك</h1>
          <p className="text-white/70">أدخل بيانات الحساب الخاص بك لإكمال التسجيل</p>
        </motion.div>

        {/* Registration Card */}
        <GlassCard>
          <form onSubmit={handleRegister} className="space-y-4">
            {error && (
              <motion.div variants={itemVariants} className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
                <p className="text-red-200 text-sm">{error}</p>
              </motion.div>
            )}

            <motion.div variants={itemVariants}>
              <GlassInput
                type="text"
                label="الاسم الكامل"
                placeholder="مثال: أحمد محمد"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassInput
                type="tel"
                label="رقم الهاتف المصري"
                placeholder="مثال: 01012345678"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError('');
                }}
                error={phoneError}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassButton
                type="submit"
                disabled={loading || !name.trim() || !phone.trim()}
                size="lg"
                className="w-full"
              >
                {loading ? 'جاري التسجيل...' : 'إكمال التسجيل'}
              </GlassButton>
            </motion.div>

            <motion.div variants={itemVariants} className="text-center text-white/60 text-sm">
              <p>بالتسجيل تقبل شروط الاستخدام وسياسة الخصوصية</p>
            </motion.div>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
}
