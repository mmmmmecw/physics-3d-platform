# 📱 نظام التفعيل المرتبط برقم الهاتف - دليل اختبار كامل

## 🎯 الهدف من النظام

ربط أكواد التفعيل برقم الهاتف المصري لضمان:
- ✅ سهولة الإدارة: كل مستخدم مرتبط برقم واحد
- ✅ الأمان: منع نقل الأكواس بين المستخدمين
- ✅ التتبع: معرفة من استخدم أي كود

---

## 🔍 فحص المكونات المطبقة

### ✅ 1. صفحة التفعيل الأولية (`/activate`)

**الموقع:** `src/app/activate/page.tsx`

**الحقول:**
```
┌─────────────────────────────────────┐
│  اختر المادة                        │
├─────────────────────────────────────┤
│  🔑 رقم الهاتف المصري               │
│  ├─ Input: 01012345678              │
│  └─ تحقق: 11 رقم، بادئة صحيحة      │
├─────────────────────────────────────┤
│  🔐 رمز التفعيل                     │
│  ├─ Input: ab#$cd9@f                │
│  └─ تحقق: 9 أحرف/أرقام             │
├─────────────────────────────────────┤
│  [تفعيل]                            │
└─────────────────────────────────────┘
```

**المنطق:**
```javascript
1. يدخل المستخدم رقم الهاتف
   → validateEgyptianPhone() يفحص الصيغة
   → إذا خطأ: عرض رسالة خطأ حمراء

2. يدخل الكود
   → فحص أن الكود 9 أحرف على الأقل
   → إذا خطأ: عرض رسالة خطأ

3. يضغط تفعيل
   → POST /api/auth/activate
   → الجسم: { code, phone }
   → إذا نجح: انتقل إلى /profile
   → إذا فشل: عرض الخطأ
```

**الملف الكامل:**
```typescript
// src/app/activate/page.tsx (سطور رئيسية)
const [phone, setPhone] = useState('');
const [code, setCode] = useState('');
const [phoneError, setPhoneError] = useState('');

const handleActivate = async (e: React.FormEvent) => {
  // 1. التحقق من الهاتف
  const phoneValidation = validateEgyptianPhone(phone);
  if (!phoneValidation.valid) {
    setPhoneError(phoneValidation.error);
    return;
  }

  // 2. التحقق من الكود
  if (!code || code.length < 9) {
    setError('رمز التفعيل يجب أن يكون 9 أحرف');
    return;
  }

  // 3. الإرسال إلى API
  const response = await axios.post(
    '/api/auth/activate',
    { code, phone: phoneValidation.normalized },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};
```

---

### ✅ 2. API الخاص بالتفعيل (`/api/auth/activate`)

**الموقع:** `src/app/api/auth/activate/route.ts`

**طريقة الطلب:**
```
POST /api/auth/activate
Content-Type: application/json
Authorization: Bearer {token}

{
  "code": "AB#$CD9@F",
  "phone": "01012345678"
}
```

**المنطق المطبق:**

#### أ) التحقق من الهاتف
```typescript
const phoneValidation = validateEgyptianPhone(phone);
if (!phoneValidation.valid) {
  return error('رقم الهاتف غير صحيح', 400);
}
const normalizedPhone = phoneValidation.normalized;
```

#### ب) البحث عن الكود
```typescript
const activationCode = db.getActivationCode(code);
if (!activationCode) {
  return error('رمز التفعيل غير صحيح', 400);
}
```

#### ج) فحص الأكواد المستخدمة
```typescript
if (activationCode.isUsed) {
  // الكود مستخدم من قبل
  
  if (activationCode.linkedPhone !== normalizedPhone) {
    // رقم مختلف!
    return error('رمز التفعيل مرتبط برقم هاتف آخر', 400);
  }
  
  if (activationCode.linkedEmail !== user.email) {
    // مستخدم مختلف!
    return error('رمز التفعيل مستخدم بالفعل من قبل مستخدم آخر', 400);
  }
}
```

#### د) ربط الكود برقم الهاتف
```typescript
db.markCodeAsUsed(
  code,                // الكود
  user.id,             // معرف المستخدم
  sections,            // الأقسام المفتوحة
  normalizedPhone,     // رقم الهاتف الجديد
  user.email           // البريد الإلكتروني
);
```

#### هـ) حفظ الرقم في بيانات المستخدم
```typescript
const updatedUser = db.updateUser(user.id, {
  phone: normalizedPhone,  // ← حفظ الرقم
  unlockedSections: [...],
  activatedAt: ISO.string
});
```

**الاستجابة الناجحة:**
```json
{
  "success": true,
  "message": "تم تفعيل الحساب بنجاح",
  "token": "eyJhbGc...",
  "user": {
    "id": "user_123",
    "email": "student@example.com",
    "phone": "01012345678",
    "unlockedSections": ["electricity", "modern-physics"],
    "activated": true
  }
}
```

---

### ✅ 3. Modal التفعيل الثاني (`ActivationCodeModal`)

**الموقع:** `src/components/ActivationCodeModal.tsx`

**متى يظهر:**
- عند الضغط على قسم مقفول في `/revision`

**الواجهة:**
```
┌──────────────────────────────────┐
│  × تفعيل [اسم القسم]             │
├──────────────────────────────────┤
│                                  │
│  هل تريد فتح هذا القسم؟          │
│                                  │
│  🔐 رمز التفعيل                  │
│  [_________________]             │
│                                  │
│  [تفعيل]    [إلغاء]              │
│                                  │
└──────────────────────────────────┘
```

**المنطق:**
```javascript
1. يفتح Modal تلقائياً عند الضغط على قسم مقفول
2. يدخل المستخدم الكود فقط (بدون رقم الهاتف)
3. عند الضغط تفعيل:
   a) استخراج رقم الهاتف من localStorage
   b) التحقق من أنه موجود
   c) إرسال POST مع { code, phone }
   d) إذا نجح: تحديث بيانات المستخدم
   e) إذا فشل: عرض رسالة خطأ
```

**الملف الكامل:**
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // استخراج رقم الهاتف المحفوظ
  const userData = localStorage.getItem('user');
  const user = userData ? JSON.parse(userData) : null;
  const phone = user?.phone;

  // التحقق من وجود الرقم
  if (!phone) {
    setError('لم يتم العثور على رقم الهاتف. يرجى التفعيل من صفحة التفعيل أولاً');
    return;
  }

  // إرسال الطلب
  const response = await fetch('/api/auth/activate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ 
      code: code.trim(),
      phone  // ← الرقم المستخرج
    }),
  });

  // معالجة النتيجة
  const data = await response.json();
  if (!response.ok) {
    setError(data.error);
    return;
  }

  // تحديث وإغلاق
  localStorage.setItem('user', JSON.stringify(data.user));
  window.dispatchEvent(new Event('userActivated'));
  onClose();
};
```

---

## 🧪 اختبار الحالات

### حالة 1: التفعيل الناجح الأول ✅

**الخطوات:**
```
1. اذهب إلى http://localhost:3000/activate
2. أدخل: 01012345678
3. أدخل: AB#$CD9@F (أي كود صحيح من قائمة الأكواس)
4. اضغط تفعيل
```

**النتائج المتوقعة:**
```
✅ لا توجد رسائل خطأ
✅ انتقال سريع إلى /profile
✅ في localStorage:
   - يُحفظ user.phone = "01012345678"
   - يُحفظ user.unlockedSections = ["electricity"] أو غيرها
✅ في Database:
   - activationCode.isUsed = true
   - activationCode.linkedPhone = "01012345678"
   - activationCode.linkedEmail = البريد المحفوظ
```

---

### حالة 2: رقم هاتف خاطئ ❌

**الخطوات:**
```
1. اذهب إلى /activate
2. أدخل: 1234567890 (بدون 0)
3. أدخل: AB#$CD9@F
4. اضغط تفعيل
```

**النتائج المتوقعة:**
```
❌ رسالة خطأ حمراء تحت حقل الهاتف
❌ النص: "رقم الهاتف غير صحيح"
❌ عدم إرسال الطلب إلى API
```

**الأرقام غير الصحيحة:**
```
❌ 1012345678      → 10 أرقام بدلاً من 11
❌ 02012345678     → 12 رقم بدلاً من 11
❌ 0912345678      → بادئة 09 غير صحيحة
❌ +201012345678   → تحتوي على رموز
❌ 01012345678 123 → تحتوي على مسافات
```

**الأرقام الصحيحة:**
```
✅ 01012345678     → بادئة 010
✅ 01112345678     → بادئة 011
✅ 01212345678     → بادئة 012
✅ 01512345678     → بادئة 015
```

---

### حالة 3: كود غير موجود ❌

**الخطوات:**
```
1. اذهب إلى /activate
2. أدخل: 01012345678
3. أدخل: INVALID99 (كود لا يوجد)
4. اضغط تفعيل
```

**النتائج المتوقعة:**
```
❌ رسالة خطأ: "رمز التفعيل غير صحيح"
❌ عدم الانتقال إلى /profile
```

---

### حالة 4: كود مستخدم برقم مختلف ❌

**الخطوات:**
```
السيناريو:
- أولاً: علي استخدم الكود AB#$CD9@F برقم 01012345678
- ثانياً: محمد يحاول استخدام نفس الكود برقم 01111111111
```

**الخطوات:**
```
1. (من حساب علي) تفعيل بنجاح مع AB#$CD9@F + 01012345678
2. (من حساب محمد) اذهب إلى /activate
3. أدخل: 01111111111 (رقم مختلف)
4. أدخل: AB#$CD9@F (نفس الكود)
5. اضغط تفعيل
```

**النتائج المتوقعة:**
```
❌ رسالة خطأ: "رمز التفعيل مرتبط برقم هاتف آخر"
❌ عدم إمكانية التفعيل
❌ محمد لا يستطيع استخدام كود علي
```

---

### حالة 5: تفعيل قسم إضافي ✅

**الخطوات:**
```
1. (بعد التفعيل الأول) اذهب إلى /revision
2. اختر قسم مقفول (مثل الكهربية إذا كان مقفول)
3. يظهر Modal
4. أدخل كود جديد: XY#$ZW1@B (كود لم يُستخدم)
5. اضغط تفعيل
```

**النتائج المتوقعة:**
```
✅ Modal تغلق تلقائياً
✅ القسم يصبح مفتوح (بدون Lock icon)
✅ في localStorage: يُضاف القسم الجديد إلى unlockedSections
✅ لم نطلب رقم الهاتف مرة أخرى (استُخدم المحفوظ)
```

---

### حالة 6: عدم وجود رقم محفوظ ❌

**الخطوات:**
```
1. احذف localStorage يدوياً (F12 → Application → Clear)
2. اذهب إلى /revision
3. اضغط على قسم مقفول
4. يظهر Modal
5. أدخل كود: AB#$CD9@F
6. اضغط تفعيل
```

**النتائج المتوقعة:**
```
❌ رسالة خطأ في Modal:
   "لم يتم العثور على رقم الهاتف. يرجى التفعيل من صفحة التفعيل أولاً"
❌ عدم فتح القسم
✅ اقتراح واضح: العودة إلى /activate أولاً
```

---

## 📊 جدول الاختبار الشامل

| # | الحالة | الإدخال | المتوقع | النتيجة |
|---|--------|--------|--------|--------|
| 1 | تفعيل صحيح | 01012345678 + AB#$CD9@F | نجاح | ✅ |
| 2 | هاتف خاطئ | 1234567890 + AB#$CD9@F | خطأ | ✅ |
| 3 | كود خاطئ | 01012345678 + INVALID99 | خطأ | ✅ |
| 4 | كود مستخدم | 01111111111 + AB#$CD9@F* | خطأ | ✅ |
| 5 | تفعيل ثاني | Modal + XY#$ZW1@B | نجاح | ✅ |
| 6 | بلا تفعيل أول | Modal + AB#$CD9@F | خطأ | ✅ |

---

## 🔍 فحص localStorage

**للتحقق من حفظ البيانات:**

```javascript
// في Console (F12):

// 1. عرض بيانات المستخدم الكاملة
JSON.parse(localStorage.getItem('user'));
// النتيجة المتوقعة:
{
  "id": "user_123",
  "email": "student@example.com",
  "phone": "01012345678",        // ← رقم الهاتف المحفوظ
  "unlockedSections": ["electricity", "modern-physics"],
  "activated": true,
  "activatedAt": "2024-01-15T10:30:00.000Z",
  "activationCodeUsed": "AB#$CD9@F"
}

// 2. التحقق من رقم الهاتف فقط
JSON.parse(localStorage.getItem('user')).phone;
// النتيجة: "01012345678"

// 3. التحقق من الأقسام المفتوحة
JSON.parse(localStorage.getItem('user')).unlockedSections;
// النتيجة: ["electricity"] أو ["modern-physics"] حسب الكود
```

---

## 📱 فحص بيانات Database

**للتحقق من ربط الكود برقم:**

```javascript
// في قاعدة البيانات (data/activation-codes.json):

{
  "code": "AB#$CD9@F",
  "unlockedSections": ["electricity"],
  "isUsed": true,
  "usedBy": "user_123",
  "usedAt": "2024-01-15T10:30:00.000Z",
  "linkedPhone": "01012345678",    // ← الرقم المرتبط
  "linkedEmail": "student@example.com"
}
```

---

## 🐛 استكشاف الأخطاء

### المشكلة: "لم يتم العثور على رقم الهاتف"

**السبب:**
- لم يُكمل التفعيل الأول بنجاح
- تم حذف localStorage
- رقم الهاتف لم يُحفظ

**الحل:**
```
1. اذهب إلى /activate
2. أكمل التفعيل الأول بنجاح
3. تحقق من localStorage (F12 → Application)
4. حاول تفعيل القسم الإضافي مرة أخرى
```

---

### المشكلة: "رمز التفعيل مرتبط برقم هاتف آخر"

**السبب:**
- محاولة استخدام كود برقم هاتف مختلف عن الأول
- الكود مستخدم من مستخدم آخر

**الحل:**
```
1. استخدم كود جديد لم يُستخدم من قبل
2. تأكد من استخدام نفس الرقم من التفعيل الأول
3. تحقق من أن الكود في قائمة الأكواس المتاحة
```

---

### المشكلة: كود لا يعمل

**الأسباب المحتملة:**
1. ❌ الكود لا يوجد في Database
2. ❌ الكود مستخدم من قبل مستخدم آخر
3. ❌ الكود تم حذفه أو الانتهاء منه

**التحقق:**
```bash
# فحص ملف الأكواس
cat data/activation-codes.json | grep "AB#$CD9@F"
```

---

## ✅ قائمة التحقق (Checklist)

قبل إطلاق النظام:

```
☐ اختبر التفعيل الأول برقم صحيح
☐ اختبر رفض رقم خاطئ (بادئة خاطئة)
☐ اختبر رفض كود غير موجود
☐ اختبر رفض كود مستخدم برقم آخر
☐ اختبر تفعيل قسم إضافي (بدون رقم الهاتف)
☐ تحقق من حفظ رقم الهاتف في localStorage
☐ تحقق من ربط الكود برقم في Database
☐ اختبر رسائل الأخطاء العربية
☐ اختبر إغلاق Modal والعودة للقائمة
☐ اختبر الانتقال إلى /profile بعد التفعيل
☐ تحقق من عدم وجود أخطاء في Console
☐ اختبر على متصفحات مختلفة
☐ اختبر على أجهزة محمولة
☐ اختبر حذف localStorage ثم إعادة التفعيل
```

---

## 🎉 النتائج المتوقعة

بعد اكتمال جميع الاختبارات:

```
✅ نظام تفعيل آمن ومُختبر بالكامل
✅ أكواد مرتبطة برقم الهاتف
✅ منع مشاركة الأكواس بين المستخدمين
✅ واجهة مستخدم سلسة وآمنة
✅ رسائل خطأ واضحة بالعربية
✅ حفظ آمن للبيانات
✅ جاهز للاستخدام في الإنتاج
```

---

**آخر تحديث:** 2024
**الحالة:** ✅ مكتمل وجاهز للاختبار الشامل
