'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface User {
  id: string;
  email: string;
  unlockedSections: string[];
}

interface Video {
  id: string;
  title: string;
  description: string;
  duration: number;
}

export default function ChapterPage() {
  const params = useParams();
  const router = useRouter();
  const sectionId = params.subject as string;
  const chapterId = params.chapter as string;
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/activate');
      return;
    }

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);

      if (!userData.unlockedSections.includes(sectionId)) {
        router.push('/dashboard');
        return;
      }
    }

    setLoading(false);
  }, [sectionId, chapterId, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl transform translate-y-1/2"></div>
      </div>

      <header className="backdrop-blur-lg bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <motion.button
            onClick={() => router.push(`/revision/${sectionId}`)}
            whileHover={{ x: -4 }}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            ← العودة
          </motion.button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            الفصل {chapterId}
          </h1>
          <div className="w-12"></div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center py-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">محتوى الفصل</h2>
          <p className="text-white/70 mb-6">سيتم تحميل محتوى الفصل قريباً</p>
          <button
            onClick={() => router.push(`/revision/${sectionId}`)}
            className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
          >
            العودة للموضوع
          </button>
        </motion.div>
      </main>
    </div>
  );
}

