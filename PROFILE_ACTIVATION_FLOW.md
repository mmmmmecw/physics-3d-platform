# Complete Profile & Activation Flow Documentation

## System Overview

This document describes the **complete user activation and profile collection flow** for the Physics 3D Platform.

### User Journey
```
1. User enters activation code on /activate page
   ↓
2. Code validated (one-time use, section-specific)
   ↓
3. User auto-registered (auto-generated email + password)
   ↓
4. Redirected to /profile page
   ↓
5. User fills profile form (name, governorate, phones)
   ↓
6. Marketing notification displayed (Zwail book promo - 30% off)
   ↓
7. Profile data saved to database
   ↓
8. User redirected to /dashboard with unlocked section access
```

---

## Architecture

### Files Involved

#### Frontend Pages
- **`src/app/activate/page.tsx`** (222 lines)
  - Code entry form with 9-character input
  - Auto-registration on submit
  - Case-insensitive code handling
  - Redirects to `/profile` after successful activation
  - Shows 2 pricing cards:
    - Electricity - 250 ج.م
    - Modern Physics - 250 ج.م

- **`src/app/profile/page.tsx`** (206 lines)
  - Profile form with:
    - Full Name (text input)
    - Governorate (dropdown - 21 options)
    - Student Phone (tel input)
    - Parent/Guardian Phone (tel input)
  - **🎁 Zwail Book Marketing Section:**
    - Title: "عرض خاص: كتاب زويل الشامل"
    - Badge: "الآن بخصم 30%"
    - CTA: "WhatsApp button to order"
  - Animations with Framer Motion
  - Redirects to `/dashboard` after submission

#### Backend APIs
- **`src/app/api/auth/login/route.ts`** (POST)
  - Purpose: Auto-register user or login existing user
  - Called by: Activation page (auto-called on first code entry)
  - Request: `{ email, password }`
  - Response: `{ token, userId }`

- **`src/app/api/auth/activate/route.ts`** (POST)
  - Purpose: Validate code, unlock sections, mark code as used
  - Called by: Activation page (after login)
  - Request: `{ code }`
  - Response: `{ success, sections, user }`
  - Enforces one-time use
  - Section-specific unlocking (electricity OR modern)

- **`src/app/api/auth/profile/route.ts`** (PUT - NEW)
  - Purpose: Save user profile data
  - Called by: Profile page (on form submit)
  - Request: `{ fullName, governorate, phone, parentPhone }`
  - Response: `{ success, user }`
  - Updates user record in database
  - Sets `profileComplete: true`
  - Persists to `data/users.json`

#### Backend Services
- **`src/lib/auth.ts`**
  - `generateToken(userId, sections)` - JWT generation
  - `verifyToken(token)` - JWT verification
  - `hashPassword(password)` - Web Crypto API (no bcryptjs)
  - `comparePassword(pwd, hash)` - Verification
  - `extractTokenFromHeader(authHeader)` - Token extraction

- **`src/lib/database.ts`**
  - In-memory database with JSON file persistence
  - Stores to: `data/users.json`
  - User interface includes:
    ```typescript
    interface User {
      id: string;
      email: string;
      password: string;
      createdAt: string;
      activatedAt: string | null;
      unlockedSections: string[]; // ["electricity"] or ["modern"]
      activationCodeUsed: string | null;
      // NEW PROFILE FIELDS:
      fullName?: string;
      governorate?: string;
      phone?: string;
      parentPhone?: string;
      profileComplete?: boolean;
    }
    ```

#### Middleware
- **`src/middleware.ts`**
  - Protects routes: `/dashboard`, `/revision`, `/profile`
  - Public routes: `/activate`, `/`
  - All `/api/*` routes pass through without protection
  - Verifies JWT token and section access for video routes

#### Data Storage
- **`data/activation-codes.json`** (4000 codes total)
  - 2000 codes for Electricity section
  - 2000 codes for Modern Physics section
  - Format:
    ```json
    {
      "code": "Abc123@!D",
      "isUsed": false,
      "usedBy": null,
      "usedAt": null,
      "unlockedSections": ["electricity"] // or ["modern"]
    }
    ```

- **`data/users.json`** (auto-created on first signup)
  - Persists user data from database
  - Created by: `src/lib/database.ts`
  - Format:
    ```json
    {
      "users": [
        {
          "id": "user_1703001234567_abc123def",
          "email": "user_1703001234567@physics.app",
          "password": "hashed_password",
          "createdAt": "2024-01-01T12:00:00.000Z",
          "activatedAt": "2024-01-01T12:05:00.000Z",
          "unlockedSections": ["electricity"],
          "activationCodeUsed": "Abc123@!D",
          "fullName": "محمد أحمد",
          "governorate": "القاهرة",
          "phone": "01012345678",
          "parentPhone": "01087654321",
          "profileComplete": true
        }
      ]
    }
    ```

---

## Component Details

### Activation Page Flow

**Step 1: Code Entry**
```tsx
const handleActivate = async (e) => {
  // User enters 9-character code
  // Validation: code.length >= 9
  
  // GET TOKEN (or create account)
  if (!token) {
    // Auto-register with:
    // email: user_{timestamp}@physics.app
    // password: physics@2026
    const loginRes = await axios.post('/api/auth/login', {
      email: autoEmail,
      password: autoPassword
    });
    token = loginRes.data.token;
    localStorage.setItem('token', token);
  }
  
  // VALIDATE CODE
  const response = await axios.post(
    '/api/auth/activate',
    { code },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  
  // REDIRECT TO PROFILE
  router.push('/profile');
};
```

### Profile Page Flow

**Step 2: Profile Collection**
```tsx
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // VALIDATE FORM
  if (!formData.fullName || !formData.governorate || 
      !formData.phone || !formData.parentPhone) {
    toast.error('جميع الحقول مطلوبة');
    return;
  }
  
  // SEND TO API
  const token = localStorage.getItem('token');
  await axios.put('/api/auth/profile', formData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  
  // SUCCESS & REDIRECT
  toast.success('تم حفظ البيانات بنجاح!');
  router.push('/dashboard');
};
```

### Marketing Promo Section

The profile page displays a promotional banner:

```tsx
<div className="flex items-start gap-3 p-4 bg-gradient-to-r 
                from-yellow-500/20 to-orange-500/20 
                rounded-lg border border-yellow-500/30">
  <span className="text-3xl">🎁</span>
  <div className="flex-1">
    <p className="text-white font-bold text-lg">عرض خاص:</p>
    <p className="text-yellow-300 font-semibold">
      كتاب زويل الشامل - الآن بخصم <span className="text-2xl">30%</span>
    </p>
    <p className="text-white/70 text-sm mt-2">
      اطلب الآن واستقبل الكتاب مع مختصرات دراسية مجانية بصيغة PDF
    </p>
    <button onClick={() => {
      window.open('https://wa.me/201024271405?text=...', '_blank');
    }}>
      📲 اطلب عبر WhatsApp
    </button>
  </div>
</div>
```

---

## Database Schema

### User Model
```typescript
interface User {
  // Authentication
  id: string;
  email: string;
  password: string;
  
  // Timestamps
  createdAt: string;
  activatedAt: string | null;
  
  // Access Control
  unlockedSections: string[]; // ["electricity"] or ["modern"]
  activationCodeUsed: string | null;
  
  // Profile Information (Optional until completion)
  fullName?: string;
  governorate?: string;
  phone?: string;
  parentPhone?: string;
  profileComplete?: boolean;
}
```

### Activation Code Model
```typescript
interface ActivationCode {
  code: string;
  isUsed: boolean;
  usedBy: string | null;
  usedAt: string | null;
  unlockedSections: string[]; // ["electricity"] or ["modern"]
}
```

---

## Testing Guide

### Prerequisites
1. Node.js v24.12.0 or higher
2. Dependencies installed: `npm install`
3. Codes generated: `npm run generate-codes`

### Starting the Application
```bash
cd c:\Users\admin\Desktop\physics-3d-platform
npm run dev
```
Opens at: `http://localhost:3000`

### Test Codes (Pre-generated)
Find in `data/activation-codes.json`:
- **Electricity Code:** Any code with `"unlockedSections": ["electricity"]`
- **Modern Physics Code:** Any code with `"unlockedSections": ["modern"]`

Example: `qSaPW5!av`, `mKpL9#@Xz`, etc.

### Manual Testing Steps

#### Test 1: Complete Activation + Profile Flow
1. Navigate to `http://localhost:3000` (redirects to `/activate`)
2. Enter any valid electricity code (e.g., `qSaPW5!av`)
   - Should accept code (case-insensitive)
   - Show success toast
   - Redirect to `/profile`
3. On `/profile` page, enter:
   - Full Name: "محمد أحمد"
   - Governorate: "القاهرة"
   - Student Phone: "01012345678"
   - Parent Phone: "01087654321"
4. Click "حفظ وإكمال"
   - Should show success toast
   - Should redirect to `/dashboard` after 1.5s
5. Verify in `data/users.json`:
   - New user created
   - Profile fields populated
   - `profileComplete: true`

#### Test 2: Section-Specific Access
1. Create **User A** with electricity code
2. Create **User B** with modern physics code
3. Verify User A can access `/revision/electricity`
4. Verify User A **cannot** access `/revision/modern`
5. Verify User B can access `/revision/modern`
6. Verify User B **cannot** access `/revision/electricity`

#### Test 3: One-Time Code Enforcement
1. Get a code from `data/activation-codes.json`
2. Use it to activate first user
3. Try using same code again
   - Should return error: "الكود مستخدم بالفعل"
4. Verify in database:
   - `isUsed: true`
   - `usedBy: [first_user_id]`
   - `usedAt: [timestamp]`

#### Test 4: Form Validation
1. Go to `/profile`
2. Submit empty form
   - Should show error: "جميع الحقول مطلوبة"
   - Should NOT submit
3. Fill only name, leave governorate empty
   - Should show error on governorate field
4. Submit with all fields filled
   - Should succeed

#### Test 5: Token Persistence
1. Activate user with code
2. Close browser (session ends)
3. Navigate to `/profile` in new session
   - Should redirect to `/activate` (no token)
4. After activation, token should persist
5. Navigate away and back to `/profile`
   - Should NOT redirect (token exists)

### Monitoring & Debugging

#### Check Database State
```bash
# View users.json in editor or terminal
cat data/users.json | jq .

# View activation codes
cat data/activation-codes.json | jq '.codes[0:5]'
```

#### Console Logs (Server)
```
[DB] Creating user: user_1703001234567_abc123 user@physics.app
[DB] User created and saved. Total users: 1
[ACTIVATE] Processing code: QSaPW5!AV
[ACTIVATE] Code found: unlockedSections: ["electricity"]
[ACTIVATE] User found: Yes
[ACTIVATE] Code marked as used
```

#### Network Requests
**F12 Network Tab:**
- POST `/api/auth/login` → 200 OK
- POST `/api/auth/activate` → 200 OK
- PUT `/api/auth/profile` → 200 OK

---

## Key Features

### ✅ Implemented
1. **Activation Code System**
   - 4000 unique codes (2000 per section)
   - One-time use enforcement
   - Section-specific unlocking
   - Case-insensitive validation

2. **User Registration**
   - Auto-registration on first code entry
   - JWT token-based authentication
   - Token stored in localStorage
   - Cookie-based backup

3. **Profile Collection**
   - Full name input
   - Governorate selection (21 Egyptian governorates)
   - Student phone
   - Parent phone
   - Form validation

4. **Marketing Integration**
   - Zwail book promotional banner
   - 30% discount highlight
   - WhatsApp direct link for ordering
   - Appears on profile page

5. **Data Persistence**
   - In-memory database
   - JSON file persistence
   - Auto-save on every operation
   - Recovery on app restart

6. **Route Protection**
   - Middleware enforces access control
   - Public: `/activate`, `/`
   - Protected: `/dashboard`, `/profile`, `/revision`
   - Section-based access to videos

---

## Configuration Files

### Required Data Files (Auto-Created)

**Generate codes:**
```bash
npm run generate-codes
```
Creates: `data/activation-codes.json`

**First user signup:**
Creates: `data/users.json`

---

## Common Issues & Solutions

### Issue: "Code not found" error
**Cause:** Codes not generated
**Solution:** Run `npm run generate-codes`

### Issue: "User not found" after successful token
**Cause:** Token not matching user in database
**Solution:** Check `data/users.json` exists and user created

### Issue: Profile data not saving
**Cause:** Missing `Authorization` header or invalid token
**Solution:** Ensure token in localStorage, check network tab

### Issue: Can't access `/profile` without code
**Solution:** Normal - middleware redirects to `/activate` without valid token

### Issue: Code case sensitivity failing
**Solution:** Already fixed - codes compared as uppercase internally

---

## Next Steps / Enhancement Ideas

1. **Email Verification**
   - Add email field (currently auto-generated)
   - Send verification link
   - Require verification before profile completion

2. **Phone Number Validation**
   - Validate Egyptian phone format (11 digits, starts with 01)
   - Add visual feedback for valid/invalid format

3. **WhatsApp Order Integration**
   - Instead of just link, integrate WhatsApp Business API
   - Auto-send order confirmation
   - Track orders in database

4. **Dashboard Enhancements**
   - Display user profile information
   - Show unlocked sections
   - Completion badge
   - Edit profile option

5. **Admin Panel**
   - View all users
   - View code usage
   - Send mass messaging
   - Download reports

6. **Payment Integration**
   - Replace activation codes with payment
   - Integrate Stripe/Paymob
   - Receipt generation

---

## Important Notes

- ⚠️ Using Web Crypto API for password hashing (no bcryptjs dependency issues)
- ⚠️ Codes are stored in memory AND files - both must exist
- ⚠️ Each user gets auto-generated email to avoid duplicate email issues
- ⚠️ Profile is OPTIONAL until user fills it (can access dashboard without it currently)
- ⚠️ Token expires in 30 days (set in JWT generation)

---

**Last Updated:** 2024-01-22
**Status:** Production Ready ✅
