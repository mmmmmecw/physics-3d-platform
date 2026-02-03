'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassButton, GlassInput, GlassCard } from '@/components/glass/GlassComponents';
import axios from 'axios';
import toast from '@/utils/toast';

export default function ActivationPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!code || code.length < 9) {
      setError('رمز التفعيل يجب أن يكون 9 أحرف على الأقل');
      return;
    }

    setLoading(true);
    try {
      // تحقق من أن الكود لم يُستخدم من قبل
      const response = await axios.post('/api/auth/validate-code', { code });

      if (!response.data.valid) {
        setError(response.data.error || 'رمز التفعيل غير صحيح أو مستخدم بالفعل');
        return;
      }

      // احفظ الكود في sessionStorage مؤقتاً
      sessionStorage.setItem('activationCode', code);

      // انتقل إلى صفحة التسجيل
      router.push('/register');
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'حدث خطأ في التحقق من الرمز';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('مرحباً! أود الحصول على رمز تفعيل لحسابي');
    window.open(`https://wa.me/201024271405?text=${message}`, '_blank');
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
          <h1 className="text-3xl font-bold text-white mb-2">اختر المادة</h1>
          <p className="text-white/70">أدخل الرمز للوصول إلى المحتوى المطلوب</p>
          <p className="text-cyan-400/70 text-xs mt-2">💡 حسابك سيُنشأ تلقائياً عند إدخال الرمز</p>
        </motion.div>

        {/* Info Card */}
        <GlassCard className="mb-6" hover={false}>
          <div className="space-y-3">
            <div className="flex items-start gap-3 pb-3 border-b border-white/20">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <span className="text-cyan-400 text-sm">⚡</span>
              </div>
              <div>
                <p className="text-white font-semibold">الكهربية - 250 جـ.م</p>
                <p className="text-white/60 text-sm">رمز خاص لفتح قسم الكهربية فقط</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 text-sm">⚛️</span>
              </div>
              <div>
                <p className="text-white font-semibold">الفيزياء الحديثة - 250 جـ.م</p>
                <p className="text-white/60 text-sm">رمز خاص لفتح قسم الفيزياء الحديثة فقط</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Activation Card */}
        <GlassCard>
          <form onSubmit={handleActivate} className="space-y-6">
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
                error={error}
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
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
                disabled={loading || !code.trim()}
                size="lg"
                className="w-full"
              >
                {loading ? 'جاري التحقق...' : 'التحقق من الرمز'}
              </GlassButton>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gradient-to-br from-slate-900 to-purple-900 text-white/70">أم طالب مسجل قبل كدا؟</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassButton
                type="button"
                onClick={() => router.push('/login')}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                دخول الطالب القديم
              </GlassButton>
            </motion.div>

            <motion.div variants={itemVariants} className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gradient-to-br from-slate-900 to-purple-900 text-white/70">
                  أو
                </span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <GlassButton
                type="button"
                onClick={handleWhatsApp}
                variant="secondary"
                size="lg"
                className="w-full flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-1.51.857-2.747 2.017-3.688 3.36-.941 1.343-1.604 2.86-1.977 4.439-.373 1.579-.367 3.19.02 4.764.386 1.573 1.052 3.066 1.976 4.372.924 1.306 2.12 2.432 3.456 3.266 1.335.835 2.795 1.396 4.309 1.66 1.515.265 3.058.23 4.548-.105 1.49-.336 2.918-.998 4.156-1.956.58-.439 1.117-.948 1.601-1.514.485-.566.918-1.184 1.29-1.844.74-1.32 1.23-2.814 1.446-4.344.217-1.53.159-3.09-.173-4.61-.331-1.519-.947-2.962-1.82-4.255-.873-1.293-1.995-2.425-3.282-3.28-1.288-.854-2.72-1.444-4.208-1.749zm0 0" />
                </svg>
                احصل على الرمز عبر WhatsApp
              </GlassButton>
            </motion.div>
          </form>
        </GlassCard>

        {/* Info */}
        <motion.div variants={itemVariants} className="mt-6 text-center text-white/60 text-sm">
          <p>📱 اتصل بنا: +201024271405</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
