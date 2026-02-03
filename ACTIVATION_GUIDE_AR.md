# 🎯 دليل التفعيل الكامل - كيفية عمل النظام

## ✅ ما تم إصلاحه

### 1. حذف صفحة Login
- ❌ تم حذف صفحة `/app/login` تماماً
- ✅ لم تعد موجودة في النظام

### 2. تفعيل المحتوى عند إدخال الكود
- ✅ عند إدخال الكود الصحيح، يتم **تفعيل الأقسام فوراً**
- ✅ يمكن الوصول إلى الفيديوهات المقفلة

---

## 🔄 سير العمل الخطوة بخطوة

### الخطوة 1: الوصول إلى الموقع
```
المستخدم يفتح: http://localhost:3000
↓
صفحة Home تحيل تلقائياً إلى: /activate
```

**الكود في `src/app/page.tsx`:**
```typescript
useEffect(() => {
  router.push('/activate');  // اذهب مباشرة للتفعيل
}, [router]);
```

---

### الخطوة 2: إدخال الكود
```
يفتح الصفحة: /activate
↓
يرى نموذج إدخال الكود (9 أحرف)
↓
يختار بين:
  • الكهربية ⚡
  • الفيزياء الحديثة ⚛️
```

**الكود في `src/app/activate/page.tsx`:**
```typescript
const handleActivate = async (e) => {
  const code = "qSaPW5!av"; // مثال
  
  // 1. تسجيل تلقائي (أول مرة)
  const loginRes = await axios.post('/api/auth/login', {
    email: `user_${Date.now()}@physics.app`,
    password: 'physics@2026'
  });
  
  // 2. التحقق من الكود وتفعيل الأقسام
  const activateRes = await axios.post('/api/auth/activate', 
    { code },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  
  // 3. حفظ الـ token الجديد (يحتوي على الأقسام)
  localStorage.setItem('token', activateRes.data.token);
  
  // 4. الذهاب لملء البيانات
  router.push('/profile');
};
```

---

### الخطوة 3: التحقق من الكود وتفعيل الأقسام ⭐ **الخطوة الحرجة**

**في `src/app/api/auth/activate/route.ts`:**

```typescript
// 1️⃣ التحقق من صحة الكود
const validation = db.validateActivationCode(code);
if (!validation.valid) {
  return error('الكود غير صحيح أو مستخدم');
}

// 2️⃣ الحصول على بيانات الكود
const activationCode = db.getActivationCode(code);
// activationCode = {
//   code: "QSaPW5!AV",
//   unlockedSections: ["electricity"],  // ⭐ القسم المفتوح
//   isUsed: false
// }

// 3️⃣ تحديث المستخدم: إضافة الأقسام المفتوحة
const updatedUser = db.updateUser(user.id, {
  unlockedSections: [...user.unlockedSections, ...activationCode.unlockedSections],
  activationCodeUsed: code,
  activatedAt: new Date().toISOString()
});

// ✅ الآن: unlockedSections = ["electricity"]

// 4️⃣ حفظ في قاعدة البيانات
// في data/users.json:
// {
//   "id": "user_123...",
//   "unlockedSections": ["electricity"],  // ⭐ تم الحفظ
//   "activatedAt": "2024-01-21..."
// }

// 5️⃣ إنشاء JWT جديد يحتوي على الأقسام
const newToken = await generateToken({
  userId: user.id,
  email: user.email,
  sections: ["electricity"]  // ⭐ الأقسام في الـ token
});

// Token يبدو هكذا (مفك):
// {
//   "userId": "user_123...",
//   "sections": ["electricity"],  // ⭐ الأقسام المفتوحة
//   "iat": 1704801000,
//   "exp": 1732337000
// }

return {
  success: true,
  token: newToken,
  unlockedSections: ["electricity"]
};
```

---

### الخطوة 4: ملء البيانات الشخصية
```
يفتح الصفحة: /profile
↓
يملأ:
  • الاسم الكامل
  • المحافظة
  • رقم الهاتف
  • رقم هاتف ولي الأمر
↓
يضغط: حفظ البيانات
```

---

### الخطوة 5: الوصول إلى Dashboard
```
يحصل على رسالة نجاح
↓
ينتقل إلى: /dashboard
↓
يرى الأقسام المفتوحة فقط:
  ✅ الكهربية (إذا كان كوده لهذا القسم)
  ❌ الفيزياء الحديثة (مقفلة)
```

---

### الخطوة 6: الوصول إلى الفيديوهات
```
يدخل: /revision/electricity
↓
Middleware يفحص الـ token:
  "هل المستخدم له أذن للدخول لـ electricity؟"
```

**في `src/middleware.ts`:**
```typescript
if (pathname.startsWith('/revision/')) {
  const section = pathname.split('/')[2]; // electricity
  
  // فك الـ token وقراءة الأقسام
  const payload = verifyTokenEdge(token);
  // payload = { sections: ["electricity"], ... }
  
  // الفحص الحرج
  if (!payload.sections.includes(section)) {
    // المستخدم لا يملك هذا القسم
    return redirect('/activate');
  }
  
  // ✅ المستخدم يملك الأذن - أكمل
  return NextResponse.next();
}
```

---

## 🔐 كيفية عمل التفعيل بالتفصيل

### القاعدة الأساسية:
```
Activation Code (في data/activation-codes.json)
    ↓
    ├─ يحتوي على: unlockedSections
    ├─ مثال: ["electricity"]
    └─ مثال: ["modern"]
         ↓
User (في data/users.json)
    ↓
    ├─ يأخذ القسم من الكود
    ├─ يضيفه إلى: unlockedSections
    ├─ مثال: unlockedSections = ["electricity"]
    └─ يتم الحفظ في الملف
         ↓
JWT Token (في localStorage)
    ↓
    ├─ يحتوي على: sections
    ├─ مثال: sections = ["electricity"]
    └─ يُرسل مع كل طلب
         ↓
Middleware Check
    ↓
    ├─ يفحص الـ token
    ├─ يقرأ: sections
    ├─ يقارن مع الـ URL
    └─ السماح أو الرفض
```

---

## 📊 البيانات في النظام

### 1. Activation Code (في `data/activation-codes.json`)
```json
{
  "code": "QSaPW5!AV",
  "isUsed": false,
  "usedBy": null,
  "usedAt": null,
  "unlockedSections": ["electricity"]  // ⭐ القسم المفتوح
}
```

### 2. User (في `data/users.json`)
```json
{
  "id": "user_1704801234_xyz123",
  "email": "user_1704801234@physics.app",
  "password": "hashed_password",
  "unlockedSections": ["electricity"],  // ⭐ الأقسام المفتوحة
  "activationCodeUsed": "QSaPW5!AV",
  "activatedAt": "2024-01-21T10:00:00Z",
  "fullName": "محمد أحمد",
  "governorate": "القاهرة",
  "phone": "01012345678",
  "parentPhone": "01087654321"
}
```

### 3. JWT Token (في localStorage)
```
Header.Payload.Signature

Payload (مفك):
{
  "userId": "user_1704801234_xyz123",
  "email": "user_1704801234@physics.app",
  "sections": ["electricity"],  // ⭐ الأقسام
  "iat": 1704801000,
  "exp": 1732337000
}
```

---

## 🧪 الاختبار

### النقاط المهمة للاختبار:

#### 1. تفعيل الكود
```
✓ إدخال كود صحيح
  → يجب أن يظهر "تم التفعيل بنجاح"
  → يجب الانتقال إلى /profile

✓ إدخال كود خاطئ
  → يجب أن يظهر "الكود غير صحيح"
  → يجب البقاء في /activate

✓ إعادة إدخال الكود (مستخدم بالفعل)
  → يجب أن يظهر "الكود مستخدم"
```

#### 2. الوصول إلى المحتوى
```
✓ بعد تفعيل كود الكهربية:
  → يمكن الدخول إلى /revision/electricity ✅
  → لا يمكن الدخول إلى /revision/modern ❌ (يحول إلى /activate)

✓ بعد تفعيل كود الفيزياء الحديثة:
  → يمكن الدخول إلى /revision/modern ✅
  → لا يمكن الدخول إلى /revision/electricity ❌
```

#### 3. الحفظ في قاعدة البيانات
```
✓ فحص data/users.json:
  → يجب أن يحتوي على المستخدم الجديد
  → unlockedSections يجب أن تحتوي على القسم المفتوح
  → يجب أن يحتوي على البيانات الشخصية بعد ملء Profile

✓ فحص data/activation-codes.json:
  → الكود المستخدم يجب أن يكون: isUsed = true
  → يجب أن يحتوي على: usedBy = user_id
  → يجب أن يحتوي على: usedAt = timestamp
```

---

## 🚀 خطوات التشغيل

```bash
# 1. توليد الأكواد
npm run generate-codes

# 2. بدء الخادم
npm run dev

# 3. الدخول
http://localhost:3000

# 4. الاختبار
- انسخ أي كود من data/activation-codes.json
- ادخله في الصفحة
- تابع العملية
```

---

## ✨ الملخص

### ✅ ما يعمل الآن:
1. ✅ لا توجد صفحة login
2. ✅ التفعيل يُضيف الأقسام إلى `unlockedSections`
3. ✅ الـ token يحتوي على الأقسام المفتوحة
4. ✅ Middleware يفحص الأقسام قبل السماح بالدخول
5. ✅ البيانات تُحفظ في JSON files
6. ✅ الكود يُستخدم مرة واحدة فقط

### 🔄 سير العمل:
```
Activate → Auto-Register → Verify Code → Update Sections 
  → Save to DB → Generate Token → Profile Form 
  → Dashboard → Check Access → Show Content
```

### 🎯 النتيجة النهائية:
**عند إدخال الكود، يتم تفعيل الأقسام فوراً ويمكن الوصول إلى المحتوى! 🎉**
