'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassButton, GlassCard, GlassInput } from '@/components/glass/GlassComponents';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { SECTIONS } from '@/lib/contentStructure';
import axios from 'axios';
import toast from '@/utils/toast';

interface User {
  id: string;
  email: string;
  fullName?: string;
  phone?: string;
  unlockedSections: string[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showActivationModal, setShowActivationModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [activationCode, setActivationCode] = useState('');
  const [activatingSection, setActivatingSection] = useState(false);
  const [activationError, setActivationError] = useState('');

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/activate');
      return;
    }

    // Load user data from localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const userData = JSON.parse(userStr);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing user data:', error);
        router.push('/activate');
        return;
      }
    }

    setLoading(false);
  }, [router]);

  const handleActivateSection = async () => {
    if (!activationCode.trim() || !selectedSection) {
      setActivationError('يرجى إدخال رمز التفعيل');
      return;
    }

    setActivationError(''); // مسح الخطأ السابق
    setActivatingSection(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        '/api/auth/activate',
        { code: activationCode.trim(), phone: user?.phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        // تحديث التوكن و بيانات المستخدم
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setUser(res.data.user);
        
        toast.success(`تم تفعيل قسم ${SECTIONS[selectedSection as keyof typeof SECTIONS]?.title} بنجاح! 🎉`);
        setShowActivationModal(false);
        setActivationCode('');
        setSelectedSection(null);
        setActivationError('');
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || 'حدث خطأ في التفعيل';
      setActivationError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setActivatingSection(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    document.cookie = 'token=; path=/; max-age=0';
    router.push('/activate');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl transform translate-y-1/2"></div>
      </div>

      {/* Header */}
      <header className="backdrop-blur-lg bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            منصة الفيزياء
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="text-white/70 text-sm">
              {user.fullName || user.email}
            </div>
            <GlassButton
              onClick={handleLogout}
              variant="danger"
              size="sm"
            >
              خروج
            </GlassButton>
          </motion.div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Welcome */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-2">
              مرحباً {user.fullName || user.email.split('@')[0]}! 👋
            </h2>
            <p className="text-white/70 text-lg">
              اختر القسم الذي تريد دراسته
            </p>
          </motion.div>

          {/* Sections Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {Object.entries(SECTIONS).map(([key, section], index) => {
              const isUnlocked = user.unlockedSections.includes(key);

              return (
                <motion.div
                  key={key}
                  variants={itemVariants}
                  whileHover={isUnlocked ? { y: -8 } : {}}
                >
                  <GlassCard
                    className={`relative overflow-hidden h-full ${
                      !isUnlocked ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'
                    }`}
                    hover={isUnlocked}
                  >
                    {/* Lock badge if not unlocked */}
                    {!isUnlocked && (
                      <div className="absolute top-4 right-4">
                        <div className="bg-red-500/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                          <svg
                            className="w-4 h-4 text-red-300"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-red-300 text-xs font-semibold">
                            مقفل
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-6">
                      {/* Title */}
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {section.title}
                        </h3>
                        <p className="text-white/70">
                          {section.description}
                        </p>
                      </div>

                      {/* Chapters preview */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-cyan-400">
                          الفصول ({section.chapters.length})
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {section.chapters.map((chapter) => (
                            <div
                              key={chapter.id}
                              className="bg-white/5 border border-white/10 rounded px-2 py-1 text-xs text-white/70"
                            >
                              {chapter.name}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Price and button */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div>
                          {isUnlocked && (
                            <div className="text-green-400 text-sm font-semibold flex items-center gap-1">
                              <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              مفعّل
                            </div>
                          )}
                        </div>
                        <GlassButton
                          onClick={() => {
                            if (isUnlocked) {
                              router.push(`/revision/${key}`);
                            } else {
                              setSelectedSection(key);
                              setShowActivationModal(true);
                            }
                          }}
                          size="sm"
                          variant={isUnlocked ? 'primary' : 'secondary'}
                        >
                          {isUnlocked ? 'ادخل الآن' : 'تفعيل'}
                        </GlassButton>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>

          {/* Call to action if nothing unlocked */}
          {user.unlockedSections.length === 0 && (
            <motion.div variants={itemVariants}>
              <GlassCard className="text-center py-12" hover={false}>
                <h3 className="text-2xl font-bold text-white mb-4">
                  🔐 لم يتم فتح أي أقسام بعد
                </h3>
                <p className="text-white/70 mb-6">
                  أدخل رمز التفعيل للوصول إلى الكهربية أو الفيزياء الحديثة
                </p>
                <GlassButton
                  onClick={() => router.push('/activate')}
                  size="lg"
                >
                  إدخال رمز التفعيل
                </GlassButton>
              </GlassCard>
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Activation Modal */}
      {showActivationModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-slate-900 border border-cyan-500/30 rounded-lg p-6 max-w-sm w-full"
          >
            <h2 className="text-2xl font-bold text-white mb-2">
              تفعيل {selectedSection && SECTIONS[selectedSection as keyof typeof SECTIONS]?.title}
            </h2>
            <p className="text-white/70 mb-6">
              أدخل رمز التفعيل لفتح هذا القسم
            </p>

            <div className="space-y-4">
              <GlassInput
                type="text"
                placeholder="أدخل رمز التفعيل"
                value={activationCode}
                onChange={(e) => setActivationCode(e.target.value)}
                autoFocus
              />

              {activationError && (
                <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                  {activationError}
                </div>
              )}

              <div className="flex gap-3">
                <GlassButton
                  onClick={handleActivateSection}
                  disabled={activatingSection}
                  variant="primary"
                  className="flex-1"
                >
                  {activatingSection ? '...جاري التفعيل' : 'تفعيل'}
                </GlassButton>
                <GlassButton
                  onClick={() => {
                    setShowActivationModal(false);
                    setActivationCode('');
                    setSelectedSection(null);
                    setActivationError('');
                  }}
                  variant="secondary"
                  className="flex-1"
                  disabled={activatingSection}
                >
                  إلغاء
                </GlassButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
