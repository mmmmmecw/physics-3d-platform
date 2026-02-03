'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassButton, GlassInput, GlassCard } from '@/components/glass/GlassComponents';
import { validateEgyptianPhone } from '@/utils/phoneValidator';
import axios from 'axios';
import toast from '@/utils/toast';

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate phone
    const phoneValidation = validateEgyptianPhone(phone);
    if (!phoneValidation.valid) {
      setPhoneError(phoneValidation.error || 'رقم الهاتف غير صحيح');
      return;
    }

    if (!code || code.length < 9) {
      setError('رمز التفعيل يجب أن يكون 9 أحرف على الأقل');
      return;
    }

    setLoading(true);
    try {
      // محاولة الدخول برقم الهاتف + الكود
      const response = await axios.post('/api/auth/login-by-code', {
        phone: phoneValidation.normalized,
        code: code.trim()
      });

      // احفظ التوكن والمستخدم
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      document.cookie = `token=${response.data.token}; path=/; max-age=2592000`;

      toast.success('تم تسجيل الدخول بنجاح!');
      router.push('/dashboard');
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'خطأ في تسجيل الدخول';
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
          <h1 className="text-3xl font-bold text-white mb-2">مرحباً بعودتك</h1>
          <p className="text-white/70">أدخل رقم الهاتف والكود الذي استخدمته قبل كده</p>
        </motion.div>

        {/* Login Card */}
        <GlassCard>
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <motion.div variants={itemVariants} className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
                <p className="text-red-200 text-sm">{error}</p>
              </motion.div>
            )}

            <motion.div variants={itemVariants}>
              <GlassInput
                type="tel"
                label="رقم الهاتف المصري"
                placeholder="مثال: 01012345678"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError('');
                  if (error) setError('');
                }}
                error={phoneError}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassInput
                type="text"
                label="رمز التفعيل"
                placeholder="مثال: ab#$cd9@f أو AB#$CD9@F"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError('');
                }}
                error={error ? '' : undefined}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                }
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassButton
                type="submit"
                disabled={loading || !phone.trim() || !code.trim()}
                size="lg"
                className="w-full"
              >
                {loading ? 'جاري تسجيل الدخول...' : 'دخول'}
              </GlassButton>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gradient-to-br from-slate-900 to-purple-900 text-white/70">أم طالب جديد؟</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassButton
                type="button"
                onClick={() => router.push('/activate')}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                تسجيل جديد
              </GlassButton>
            </motion.div>
          </form>
        </GlassCard>

        {/* Info */}
        <motion.div variants={itemVariants} className="mt-6 text-center text-white/60 text-sm">
          <p>📱 إذا نسيت الكود: +201024271405</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
