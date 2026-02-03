# System Architecture & Data Flow Diagram

## 🔄 Complete User Journey Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                         STUDENT LANDING                             │
│                         (http://localhost:3000)                     │
│                                                                     │
│                    GET / → Middleware checks token                 │
│                    ✗ No token → Redirect to /activate              │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    ACTIVATION PAGE (/activate)                      │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │  🔒 Activation Code Entry Form                             │  │
│  │                                                             │  │
│  │  [Input: 9-character code, e.g., qSaPW5!av]               │  │
│  │  [Button: تفعيل]                                          │  │
│  │                                                             │  │
│  │  📝 Info Cards:                                             │  │
│  │     ⚡ Electricity - 250 ج.م                              │  │
│  │     ⚛️  Modern Physics - 250 ج.م                          │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  User enters code → handleActivate() called                        │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│              STEP 1: AUTO-REGISTRATION                              │
│                                                                     │
│  POST /api/auth/login                                              │
│  {                                                                  │
│    email: "user_1704801234@physics.app",  // auto-generated        │
│    password: "physics@2026"                                        │
│  }                                                                  │
│                                                                     │
│  ↓                                                                  │
│                                                                     │
│  📁 Check database → User doesn't exist                           │
│  ✓ Create new user with auto-generated email/password             │
│  ✓ Save to users.json                                             │
│  ✓ Return JWT token                                               │
│                                                                     │
│  Response: { token: "eyJhbGc..." }                                │
│  Store: localStorage.setItem('token', token)                      │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│              STEP 2: CODE VALIDATION & UNLOCKING                    │
│                                                                     │
│  POST /api/auth/activate                                           │
│  {                                                                  │
│    code: "qSaPW5!av",                                             │
│    headers: { Authorization: "Bearer eyJhbGc..." }                │
│  }                                                                  │
│                                                                     │
│  ↓                                                                  │
│                                                                     │
│  1️⃣ Verify JWT token → ✓ Valid                                   │
│  2️⃣ Look up code in database                                     │
│  3️⃣ Check if already used → ✗ Not used                          │
│  4️⃣ Mark as used: { usedBy: user_id, usedAt: now }              │
│  5️⃣ Get unlockedSections: ["electricity"]                        │
│  6️⃣ Update user: unlockedSections = ["electricity"]             │
│  7️⃣ Save to users.json                                           │
│                                                                     │
│  Response: { success: true, sections: ["electricity"] }           │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│         SUCCESS! REDIRECT TO PROFILE PAGE (/profile)               │
│                                                                     │
│  router.push('/profile')                                           │
│  Middleware checks token → ✓ Valid                                │
│  Allows access to /profile                                        │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│                  PROFILE COLLECTION PAGE                            │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │  📝 PROFILE FORM                                            │ │
│  │                                                              │ │
│  │  1. Full Name                                              │ │
│  │     [Input: محمد أحمد]                                   │ │
│  │                                                              │ │
│  │  2. Governorate                                            │ │
│  │     [Dropdown: 21 options - Cairo, Alexandria, etc.]       │ │
│  │                                                              │ │
│  │  3. Student Phone                                          │ │
│  │     [Input: 01012345678]                                  │ │
│  │                                                              │ │
│  │  4. Parent Phone                                           │ │
│  │     [Input: 01087654321]                                  │ │
│  │                                                              │ │
│  │  [Button: حفظ وإكمال]                                     │ │
│  │                                                              │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │  🎁 MARKETING PROMO SECTION                                 │ │
│  │                                                              │ │
│  │  عرض خاص: كتاب زويل الشامل                                │ │
│  │  الآن بخصم 30%                                             │ │
│  │                                                              │ │
│  │  اطلب الآن واستقبل الكتاب مع مختصرات دراسية مجانية        │ │
│  │  بصيغة PDF                                                  │ │
│  │                                                              │ │
│  │  [📲 اطلب عبر WhatsApp]                                    │ │
│  │      ↓ Opens: wa.me/201024271405                           │ │
│  │                                                              │ │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  User fills form & clicks submit → handleSubmit() called          │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│         STEP 3: PROFILE DATA SAVE & USER COMPLETION                │
│                                                                     │
│  PUT /api/auth/profile                                             │
│  {                                                                  │
│    fullName: "محمد أحمد",                                        │
│    governorate: "القاهرة",                                        │
│    phone: "01012345678",                                          │
│    parentPhone: "01087654321",                                    │
│    headers: { Authorization: "Bearer eyJhbGc..." }               │
│  }                                                                  │
│                                                                     │
│  ↓                                                                  │
│                                                                     │
│  1️⃣ Verify JWT token → ✓ Valid                                   │
│  2️⃣ Validate all fields → ✓ All present                          │
│  3️⃣ Get user by ID → ✓ Found                                    │
│  4️⃣ Update user record with profile fields                       │
│  5️⃣ Set profileComplete: true                                    │
│  6️⃣ Save to users.json                                           │
│                                                                     │
│  Updated User in Database:                                         │
│  {                                                                  │
│    "id": "user_1704801234_xyz123",                                │
│    "email": "user_1704801234@physics.app",                        │
│    "unlockedSections": ["electricity"],                           │
│    "fullName": "محمد أحمد",     ← NEW                            │
│    "governorate": "القاهرة",     ← NEW                            │
│    "phone": "01012345678",        ← NEW                            │
│    "parentPhone": "01087654321",  ← NEW                            │
│    "profileComplete": true        ← NEW                            │
│  }                                                                  │
│                                                                     │
│  Response: { success: true, user: {...} }                         │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│         SUCCESS! REDIRECT TO DASHBOARD (/dashboard)                │
│                                                                     │
│  toast.success('تم حفظ البيانات الشخصية بنجاح!')               │
│  setTimeout(() => router.push('/dashboard'), 1500)               │
│  Middleware checks token → ✓ Valid                                │
│  Allows access to /dashboard                                      │
│                                                                     │
│  User can now:                                                      │
│  ✓ View unlocked videos (electricity section)                     │
│  ✓ Access profile settings                                        │
│  ✓ Track progress                                                 │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Browser)                          │
│                                                                     │
│  Pages:                                                             │
│  ├── /              (redirects to /activate)                       │
│  ├── /activate      (code entry form)                              │
│  ├── /profile       (profile collection form) ← NEW                │
│  └── /dashboard     (main content - protected)                     │
│                                                                     │
│  Components:                                                        │
│  ├── GlassButton    (styled button component)                      │
│  ├── GlassInput     (styled input component)                       │
│  ├── GlassCard      (styled card container)                        │
│  └── Animations     (Framer Motion)                                │
│                                                                     │
│  Storage:                                                           │
│  └── localStorage.token  (JWT for auth)                           │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                                  ↑
                                  │ HTTP/HTTPS
                                  │
┌─────────────────────────────────────────────────────────────────────┐
│                     MIDDLEWARE (Next.js)                            │
│                                                                     │
│  src/middleware.ts                                                  │
│  ├── Route Protection                                              │
│  │   ├── Public: / , /activate                                    │
│  │   ├── Protected: /profile, /dashboard, /revision               │
│  │   └── API: pass-through to endpoints                           │
│  │                                                                  │
│  ├── Token Verification                                           │
│  │   ├── Extract from headers or cookies                          │
│  │   ├── Verify JWT signature                                     │
│  │   └── Check expiration (30 days)                               │
│  │                                                                  │
│  └── Section Access Control                                        │
│      ├── /revision/electricity → check unlockedSections           │
│      └── /revision/modern → check unlockedSections                │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                                  ↑
                                  │ HTTP/HTTPS
                                  │
┌─────────────────────────────────────────────────────────────────────┐
│                   API LAYER (Next.js Routes)                        │
│                                                                     │
│  POST /api/auth/login                                              │
│  ├── Input: { email, password }                                    │
│  ├── Check if user exists                                         │
│  ├── If not: create user + hash password                          │
│  └── Return: { token, userId }                                    │
│                                                                     │
│  POST /api/auth/activate                                           │
│  ├── Input: { code }                                              │
│  ├── Verify token from Authorization header                        │
│  ├── Look up code in database                                     │
│  ├── Verify not already used                                      │
│  ├── Mark as used                                                 │
│  └── Return: { success, sections, user }                          │
│                                                                     │
│  PUT /api/auth/profile  ← NEW                                      │
│  ├── Input: { fullName, governorate, phone, parentPhone }         │
│  ├── Verify token from Authorization header                        │
│  ├── Validate all fields                                          │
│  ├── Get user by ID from token                                    │
│  ├── Update profile fields                                        │
│  ├── Set profileComplete = true                                   │
│  └── Return: { success, user }                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                                  ↑
                                  │
┌─────────────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER (lib/)                             │
│                                                                     │
│  src/lib/auth.ts                                                    │
│  ├── generateToken(userId, sections)                              │
│  │   └── Creates JWT with 30-day expiration                       │
│  ├── verifyToken(token)                                           │
│  │   └── Validates JWT signature & expiration                     │
│  ├── extractTokenFromHeader(authHeader)                           │
│  │   └── Extracts bearer token from "Bearer ..."                  │
│  ├── hashPassword(password)                                        │
│  │   └── Uses Web Crypto API (no dependencies)                    │
│  └── comparePassword(pwd, hash)                                   │
│      └── Verifies password matches hash                           │
│                                                                     │
│  src/lib/database.ts                                               │
│  ├── In-Memory Storage                                            │
│  │   ├── users: Map<id, User>                                    │
│  │   ├── activationCodes: Map<code, ActivationCode>              │
│  │   └── usersByEmail: Map<email, id>                            │
│  │                                                                  │
│  ├── Persistence                                                   │
│  │   ├── loadUsers() from data/users.json                         │
│  │   ├── saveUsers() to data/users.json                           │
│  │   ├── loadActivationCodes() from data/activation-codes.json    │
│  │   └── Auto-save on every operation                             │
│  │                                                                  │
│  └── Methods                                                       │
│      ├── createUser(email, password)                              │
│      ├── getUserById(id)                                          │
│      ├── getUserByEmail(email)                                    │
│      ├── updateUser(id, updates)                                  │
│      ├── getActivationCode(code)                                  │
│      └── markCodeAsUsed(code, userId, sections)                   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    DATA PERSISTENCE LAYER                           │
│                                                                     │
│  data/users.json                                                    │
│  {                                                                  │
│    "users": [                                                       │
│      {                                                              │
│        "id": "user_1704801234_xyz123",                            │
│        "email": "user_1704801234@physics.app",                    │
│        "password": "hashed_password_...",                         │
│        "createdAt": "2024-01-09T12:00:00Z",                       │
│        "activatedAt": "2024-01-09T12:05:00Z",                     │
│        "unlockedSections": ["electricity"],                       │
│        "activationCodeUsed": "qSaPW5!av",                         │
│        "fullName": "محمد أحمد",                                  │
│        "governorate": "القاهرة",                                  │
│        "phone": "01012345678",                                    │
│        "parentPhone": "01087654321",                              │
│        "profileComplete": true                                    │
│      }                                                              │
│    ]                                                                │
│  }                                                                  │
│                                                                     │
│  data/activation-codes.json                                        │
│  {                                                                  │
│    "codes": [                                                       │
│      {                                                              │
│        "code": "qSaPW5!av",                                       │
│        "isUsed": true,                                            │
│        "usedBy": "user_1704801234_xyz123",                        │
│        "usedAt": "2024-01-09T12:05:00Z",                          │
│        "unlockedSections": ["electricity"]                        │
│      }                                                              │
│    ]                                                                │
│  }                                                                  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔒 Security Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                    PASSWORD HASHING FLOW                            │
│                                                                     │
│  User Signs Up with Code                                           │
│  ├── Auto-generated password: "physics@2026"                       │
│  ├── Sent to hashPassword()                                        │
│  │   ├── Generate random salt (32 bytes)                           │
│  │   ├── Derive key using PBKDF2 (Web Crypto API)                 │
│  │   ├── Hash iterations: 100,000                                  │
│  │   └── Return: Base64(salt + hash)                              │
│  └── Stored in database (never plain text)                         │
│                                                                     │
│  Later: User Logs In                                               │
│  ├── Enter password: "physics@2026"                               │
│  ├── Sent to comparePassword()                                     │
│  │   ├── Extract salt from stored hash                            │
│  │   ├── Derive key using same method                             │
│  │   └── Compare with stored hash                                 │
│  └── If match: ✓ Login successful                                 │
│                                                                     │
│  Browser stores JWT token (not password)                           │
│  ├── localStorage: token (survives page refresh)                   │
│  └── Cookie: token (backup with max-age=2592000)                  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                      JWT TOKEN FLOW                                 │
│                                                                     │
│  Generate Token                                                     │
│  ├── Payload: { userId, sections, iat, exp }                      │
│  │   ├── userId: "user_1704801234_xyz123"                         │
│  │   ├── sections: ["electricity"]                                │
│  │   ├── iat: 1704801000 (issued at)                              │
│  │   └── exp: 1732337000 (30 days later)                          │
│  │                                                                  │
│  ├── Sign with secret key (Web Crypto HMAC)                       │
│  └── Return: "eyJhbGc.eyJpZC.SflKxwRJSM"                          │
│                                                                     │
│  Store Token                                                        │
│  ├── localStorage.setItem('token', jwt)                           │
│  └── document.cookie = 'token=jwt; max-age=2592000'              │
│                                                                     │
│  Verify Token (On Protected Request)                               │
│  ├── Extract from: Authorization: Bearer <token>                  │
│  ├── Verify signature with secret key                             │
│  ├── Check expiration date                                        │
│  ├── If valid: ✓ Extract payload                                  │
│  └── If invalid: ✗ Reject request                                 │
│                                                                     │
│  Use Token to Check Access                                         │
│  ├── For /revision/electricity:                                   │
│  │   └── Check: "electricity" in payload.sections?               │
│  │       ├── Yes: ✓ Allow access                                  │
│  │       └── No: ✗ Redirect to /activate                          │
│  └── For /revision/modern:                                        │
│      └── Check: "modern" in payload.sections?                     │
│          ├── Yes: ✓ Allow access                                  │
│          └── No: ✗ Redirect to /activate                          │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│              ONE-TIME CODE ENFORCEMENT                              │
│                                                                     │
│  Code State Timeline                                                │
│  │                                                                  │
│  ├─► Initial State                                                 │
│  │   ├── isUsed: false                                             │
│  │   ├── usedBy: null                                              │
│  │   └── usedAt: null                                              │
│  │                                                                  │
│  ├─► First Use                                                     │
│  │   ├── Verify: isUsed == false ✓                                │
│  │   ├── Mark as used: isUsed = true                              │
│  │   ├── Record user: usedBy = user_id                            │
│  │   ├── Record time: usedAt = "2024-01-09T12:05:00Z"            │
│  │   └── Return: { success: true, sections: [...] }              │
│  │                                                                  │
│  └─► Subsequent Use Attempts                                       │
│      ├── Verify: isUsed == false ✗ (already true)                │
│      ├── Deny usage                                               │
│      └── Return: { error: "الكود مستخدم بالفعل" }              │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Model Relationships

```
┌──────────────────────┐         ┌──────────────────────┐
│   ACTIVATION CODE    │         │       USER           │
├──────────────────────┤         ├──────────────────────┤
│ code (PK)            │         │ id (PK)              │
│ isUsed (boolean)     │         │ email                │
│ usedBy (FK) ──┐      │◄────────┼─ password (hashed)   │
│ usedAt (date)       │         │ createdAt            │
│ unlockedSections    │         │ activatedAt          │
│  (array)            │         │ unlockedSections     │
│                     │         │  (array)             │
│ Sample:             │         │ activationCodeUsed   │
│ {                   │         │ fullName             │
│   "code": "ab12...",│         │ governorate          │
│   "isUsed": true,   │         │ phone                │
│   "usedBy":         │         │ parentPhone          │
│   "user_123...",    │         │ profileComplete      │
│   "usedAt":         │         │                      │
│   "2024-01-09...",  │         │ Sample:              │
│   "unlockedSections│         │ {                    │
│   ["electricity"]   │         │   "id": "user_1...", │
│ }                   │         │   "email":           │
│                     │         │   "user_...@...",    │
│                     │         │   "fullName":        │
│                     │         │   "محمد",            │
│                     │         │   "governorate":     │
│                     │         │   "القاهرة",         │
│                     │         │   "profileComplete"  │
│                     │         │   : true             │
│                     │         │ }                    │
└──────────────────────┘         └──────────────────────┘
          │                              △
          │ Many codes per              │
          │ section                      │ Used by one
          │                              │ user
          └──────────────────────────────┘
```

---

## 🔄 State Management

```
Browser State:
├── localStorage
│   ├── token: "eyJhbGc..."  (JWT)
│   └── email: "user_...@physics.app"
│
└── Cookies
    └── token: "eyJhbGc..." (with max-age=30 days)

Server State:
├── Memory (Database class - Singleton)
│   ├── users: Map<id, User>
│   ├── activationCodes: Map<code, Code>
│   └── usersByEmail: Map<email, id>
│
└── Files (Persistent)
    ├── data/users.json (JSON file)
    └── data/activation-codes.json (JSON file)

Sync Flow:
├── User action in browser
├── → API request with token
├── → Server updates memory & files
├── → Immediate file save (sync)
├── → Response sent to browser
└── → Browser updates state (re-render)

Recovery Flow:
├── App starts
├── → Database loads users.json into memory
├── → Database loads activation-codes.json
├── → Ready to serve requests
└── → If files missing: start fresh (auto-create on first save)
```

---

## 🎯 Key Integration Points

```
Activation Code Generation
│
├─ npm run generate-codes
├─ scripts/generateCodes.js
├─ Creates 4000 unique codes
├─ Stores to data/activation-codes.json
└─ Ready for distribution

     ↓

Code Entry on Frontend
│
├─ /activate page
├─ User enters code
├─ Client-side validation (length check)
├─ POST /api/auth/login (auto-register)
└─ POST /api/auth/activate (validate code)

     ↓

Auto-Registration
│
├─ Check if email exists
├─ If not: hashPassword("physics@2026")
├─ Create user record
├─ Save to data/users.json
├─ Generate JWT token
└─ Return token to client

     ↓

Code Validation
│
├─ Verify JWT from Authorization header
├─ Look up code in database
├─ Check if already used
├─ If new: mark as used
├─ Update user.unlockedSections
├─ Save changes to data/users.json
└─ Return success to client

     ↓

Redirect to Profile
│
├─ Client stores token (localStorage)
├─ router.push('/profile')
├─ Middleware validates token
├─ Load profile form page
└─ User fills form

     ↓

Profile Submission
│
├─ Validate all form fields
├─ PUT /api/auth/profile
├─ Verify JWT token
├─ Update user record with profile fields
├─ Set profileComplete = true
├─ Save to data/users.json
└─ Return success

     ↓

Access Dashboard
│
├─ Redirect to /dashboard
├─ Middleware checks token & sections
├─ Load dashboard with unlocked content
├─ User can view videos in their section
└── Session persists (token in localStorage)
```

---

This architecture supports:
- ✅ Scalability (no external dependencies)
- ✅ Security (JWT + password hashing)
- ✅ Persistence (JSON files + in-memory sync)
- ✅ User experience (smooth flow)
- ✅ Marketing integration (promo banner)
- ✅ Future migrations (clear separation of concerns)

