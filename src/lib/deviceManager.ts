/**
 * Device Manager - يتعامل مع معرفات الأجهزة والجلسات
 */

import crypto from 'crypto';

export interface DeviceInfo {
  deviceId: string;
  userAgent: string;
  ipAddress?: string;
  createdAt: string;
  lastActivity: string;
}

/**
 * توليد معرف فريد للجهاز
 * يعتمد على: User Agent + WebGL Renderer + Screen Resolution
 */
export function generateDeviceId(userAgent?: string): string {
  // في بيئة الـ Node.js، نستخدم معلومات مختلفة
  const deviceSignature = `${userAgent || 'unknown'}-${Date.now()}`;
  return crypto
    .createHash('sha256')
    .update(deviceSignature)
    .digest('hex')
    .substring(0, 32);
}

/**
 * التحقق من تطابق معرف الجهاز
 */
export function verifyDeviceId(storedDeviceId: string, currentDeviceSignature: string): boolean {
  return storedDeviceId === currentDeviceSignature;
}

/**
 * إنشاء بصمة جهاز فريدة من نوعها
 */
export function createDeviceFingerprint(userAgent?: string): string {
  // هذه هي نسخة مبسطة - في الإنتاج، استخدم مكتبة متخصصة مثل FingerprintJS
  const signature = `${userAgent || 'unknown'}-${Math.random()}`;
  return crypto
    .createHash('sha256')
    .update(signature)
    .digest('hex')
    .substring(0, 32);
}
