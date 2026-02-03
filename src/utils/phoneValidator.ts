/**
 * التحقق من صحة أرقام الهاتف المصرية
 */

export interface PhoneValidationResult {
  valid: boolean;
  error?: string;
  normalized?: string; // الرقم بدون فراغات أو رموز
}

/**
 * التحقق من صحة رقم الهاتف المصري
 * - يجب أن يكون 11 رقم
 * - يجب أن يبدأ بـ 010 أو 011 أو 012 أو 015
 */
export function validateEgyptianPhone(phone: string): PhoneValidationResult {
  // إزالة جميع المسافات والرموز
  const normalized = phone.replace(/[\s\-\(\)]/g, '').trim();

  // التحقق من أنه أرقام فقط
  if (!/^\d+$/.test(normalized)) {
    return {
      valid: false,
      error: 'يجب إدخال أرقام فقط'
    };
  }

  // التحقق من الطول (11 رقم)
  if (normalized.length !== 11) {
    return {
      valid: false,
      error: 'رقم الهاتف يجب أن يكون 11 رقم'
    };
  }

  // التحقق من أنه يبدأ بـ 0
  if (!normalized.startsWith('0')) {
    return {
      valid: false,
      error: 'رقم الهاتف يجب أن يبدأ بـ 0'
    };
  }

  // التحقق من الخطوط المدعومة (010, 011, 012, 015)
  const supportedPrefixes = ['010', '011', '012', '015'];
  const prefix = normalized.substring(0, 3);

  if (!supportedPrefixes.includes(prefix)) {
    return {
      valid: false,
      error: 'رقم الهاتف يجب أن يبدأ بـ 010 أو 011 أو 012 أو 015'
    };
  }

  return {
    valid: true,
    normalized
  };
}

/**
 * تنسيق رقم الهاتف للعرض
 * مثال: 01012345678 -> 0101 234 5678
 */
export function formatPhoneForDisplay(phone: string): string {
  const normalized = phone.replace(/[\s\-\(\)]/g, '').trim();
  if (normalized.length !== 11) return phone;
  return `${normalized.substring(0, 4)} ${normalized.substring(4, 7)} ${normalized.substring(7)}`;
}

/**
 * إزالة التنسيق من رقم الهاتف
 */
export function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-\(\)]/g, '').trim();
}
