'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // مباشرة للتفعيل - بدون login
    router.push('/activate');
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-6 flex justify-center">
          <div className="animate-spin">
            <div className="w-12 h-12 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full"></div>
          </div>
        </div>
        <h1 className="text-white text-2xl">جاري التحميل...</h1>
      </div>
    </div>
  );
}
