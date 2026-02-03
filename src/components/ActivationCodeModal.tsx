'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassButton, GlassInput, GlassCard } from '@/components/glass/GlassComponents';

interface ActivationCodeModalProps {
  isOpen: boolean;
  sectionId: string;
  sectionName: string;
  onClose: () => void;
  onActivationSuccess: (sectionId: string) => void;
}

export const ActivationCodeModal: React.FC<ActivationCodeModalProps> = ({
  isOpen,
  sectionId,
  sectionName,
  onClose,
  onActivationSuccess,
}) => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      const user = userData ? JSON.parse(userData) : null;
      const phone = user?.phone;

      // إذا لم يكن هناك رقم هاتف، لا يمكن تفعيل قسم إضافي
      if (!phone) {
        setError('يجب أن تكون قد أكملت التسجيل والتفعيل الأول من /activate');
        setLoading(false);
        return;
      }

      const response = await fetch('/api/auth/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          code: code.trim(),
          phone
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'رمز التفعيل غير صحيح');
        return;
      }

      // حدّث بيانات المستخدم
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('userActivated'));
      }

      setSuccess(true);
      setCode('');

      // Close modal after success message
      setTimeout(() => {
        onActivationSuccess(sectionId);
        onClose();
      }, 1500);
    } catch (err) {
      setError('حدث خطأ في العملية، يرجى المحاولة مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = `مرحباً! أريد الحصول على رمز تفعيل ل ${sectionName}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/201234567890?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-4"
          >
            <GlassCard className="rounded-2xl p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  تفعيل {sectionName}
                </h2>
                <p className="text-gray-400 text-sm">
                  أدخل رمز التفعيل الخاص بك للوصول إلى هذا المحتوى
                </p>
              </div>

              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="text-4xl mb-4">✓</div>
                  <p className="text-green-400 font-semibold">
                    تم تفعيل {sectionName} بنجاح!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <GlassInput
                      type="text"
                      placeholder="أدخل رمز التفعيل (9 أحرف)"
                      value={code}
                      onChange={(e) => setCode(e.target.value.toUpperCase())}
                      maxLength={20}
                      disabled={loading}
                      className="w-full text-center font-mono"
                    />
                    {error && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-red-400 text-sm mt-2 text-center"
                      >
                        {error}
                      </motion.p>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <GlassButton
                      type="submit"
                      disabled={!code.trim() || loading}
                      className="flex-1"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="inline-block animate-spin">⏳</span>
                          جاري...
                        </span>
                      ) : (
                        'تفعيل'
                      )}
                    </GlassButton>
                    <GlassButton
                      onClick={onClose}
                      disabled={loading}
                      className="flex-1 bg-gray-700 hover:bg-gray-600"
                    >
                      إغلاق
                    </GlassButton>
                  </div>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full mt-4 py-3 px-4 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-400 font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>💬</span>
                    اتصل بي عبر واتساب للحصول على الرمز
                  </button>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
