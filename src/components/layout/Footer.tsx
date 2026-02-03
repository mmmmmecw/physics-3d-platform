'use client'

import React from 'react'

export const Footer = () => {
  return (
    <footer className="bg-darker border-t border-primary/20 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">منصة الفيزياء</h3>
            <p className="text-gray text-sm">
              منصة تعليمية متقدمة لتعليم الفيزياء للطلاب مع تصورات ثلاثية الأبعاد ومختبر تفاعلي
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold text-light mb-4">الروابط</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray hover:text-primary transition">الرئيسية</a></li>
              <li><a href="/revision" className="text-gray hover:text-primary transition">المراجعة</a></li>
              <li><a href="/lab" className="text-gray hover:text-primary transition">المختبر</a></li>
              <li><a href="/contact" className="text-gray hover:text-primary transition">التواصل</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-light mb-4">التواصل</h4>
            <p className="text-gray text-sm mb-2">البريد الإلكتروني: contact@physics.edu</p>
            <p className="text-gray text-sm">الهاتف: +20 123 456 7890</p>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-8 pt-8">
          <p className="text-center text-gray text-sm">
            © 2024 منصة الفيزياء التفاعلية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
