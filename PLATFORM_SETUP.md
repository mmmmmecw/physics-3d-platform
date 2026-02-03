# Physics 3D Platform - Production Setup Guide

## Overview
This is a **premium educational video platform** for Arabic Physics (3rd Secondary Grade) with:
- Activation code-based access system (no online payment)
- Protected video streaming
- 3D Glass UI with motion animations
- WhatsApp integration
- Middleware-based security

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Activation Codes
```bash
npm run generate-codes
```
This creates `data/activation-codes.json` with 4000 unique 9-character codes.

### 3. Environment Setup
Create a `.env.local` file:
```
JWT_SECRET=your-secret-key-change-in-production
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
```

Visit: `http://localhost:3000`

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── login/route.ts      # Login endpoint
│   │       └── activate/route.ts   # Activation endpoint
│   ├── login/page.tsx              # Login page (3D Glass UI)
│   ├── activate/page.tsx           # Activation page with WhatsApp
│   ├── dashboard/page.tsx          # Main dashboard (sections grid)
│   ├── revision/
│   │   ├── [subject]/page.tsx      # Chapters by section
│   │   └── [subject]/[chapter]/page.tsx  # Videos list
│   └── layout.tsx
├── components/
│   ├── glass/
│   │   └── GlassComponents.tsx     # Reusable glass UI buttons, cards, inputs
│   ├── 3d/
│   │   └── PremiumHeroScene.tsx    # 3D hero background
│   └── WhatsAppButton.tsx          # Floating WhatsApp button
├── lib/
│   ├── database.ts                 # In-memory database layer
│   ├── auth.ts                     # JWT & password utilities
│   └── contentStructure.ts         # Content organization
├── middleware.ts                   # Route protection & access control
└── styles/
    └── globals.css                 # Glass UI styling
```

---

## 🔐 Access System

### Content Organization
```
Comprehensive Revision
├── Electricity (250 EGP)
│   ├── Charges
│   ├── Electric Potential
│   ├── Electric Current
│   └── Electrical Circuits
└── Modern Physics (250 EGP)
    ├── Light & Radiation
    ├── Atomic Models
    ├── Radioactivity
    └── Energy & Mass
```

### User Flow
1. **Register/Login** → `/login`
2. **First-time users** see pricing & WhatsApp CTA
3. **Activate Code** → `/activate`
4. **Access Dashboard** → `/dashboard`
5. **Browse Sections** → `/revision/[section]`
6. **Watch Videos** → Protected via middleware

---

## 🎯 Key Features

### 1. Activation Code System
- **4000 unique codes** generated
- Each code: 9 characters with uppercase, lowercase, numbers, special chars
- **One-time use only** - becomes invalid after activation
- Codes stored in JSON format (replace with database in production)

### 2. Authentication
- JWT-based token system
- Passwords hashed with bcrypt
- 30-day token expiration
- Server-side validation only

### 3. Content Protection
- Middleware checks authentication & section access
- Videos only accessible to authorized users
- Server-side route protection
- Unauthorized redirects to `/activate` or `/login`

### 4. Premium UI/UX
- **Glassmorphism**: Blur, transparency, frosted glass effect
- **Dark theme**: Slate-900, purple-900 gradients
- **Animations**: Framer Motion page transitions & hover effects
- **3D**: React Three Fiber hero scene with auto-rotating 3D objects
- **Micro-interactions**: Button depth effects, hover animations

### 5. WhatsApp Integration
- Floating button (bottom-right, always visible)
- Auto-generates WhatsApp message
- Links to: `+201024271405`
- Glassmorphic styling with glow effect

---

## 📊 Database Structure

### Activation Code Object
```typescript
{
  code: string,                          // 9-char unique code
  isUsed: boolean,                       // true = activated
  usedBy: string | null,                 // user ID
  usedAt: Date | null,                   // activation timestamp
  unlockedSections: ["electricity", "modern"] | []
}
```

### User Object
```typescript
{
  id: string,
  email: string,
  password: string,                      // bcrypt hashed
  createdAt: Date,
  activatedAt: Date | null,
  unlockedSections: string[],            // ['electricity'] or ['modern'] or both
  activationCodeUsed: string | null
}
```

---

## 🔌 API Endpoints

### POST `/api/auth/login`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "unlockedSections": [],
    "activated": false
  }
}
```

### POST `/api/auth/activate`
**Headers:** `Authorization: Bearer JWT_TOKEN`
```json
{
  "code": "aB#$cD9@f"
}
```
**Response:**
```json
{
  "success": true,
  "token": "NEW_JWT_TOKEN",
  "unlockedSections": ["electricity"]
}
```

---

## 🛡️ Security Features

- **No client-side trust**: All validation on server
- **Middleware protection**: Edge-level route validation
- **Password hashing**: bcrypt with salt rounds=10
- **JWT tokens**: HS256 algorithm, 30-day expiration
- **One-time codes**: Cannot be reused after activation
- **Server-side rendering**: Videos never exposed as public URLs
- **CORS-safe**: API calls through Next.js routes

---

## 🎨 Customization

### Change Colors
Edit `src/styles/globals.css`:
```css
:root {
  --primary: #00d4ff;    /* Cyan - main accent */
  --secondary: #ff006e;  /* Pink - secondary */
  --accent: #8338ec;     /* Purple - tertiary */
}
```

### Change WhatsApp Number
Edit `src/components/WhatsAppButton.tsx`:
```typescript
<WhatsAppButton 
  phoneNumber="201024271405"
  message="Custom message here"
/>
```

### Add Real Database
Replace `src/lib/database.ts` with:
- PostgreSQL + Prisma
- MongoDB + Mongoose
- Firebase Firestore
- Supabase

---

## 📦 Production Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Environment Variables (Production)
```
JWT_SECRET=your-complex-secret-key-min-32-chars
NEXT_PUBLIC_API_URL=https://yourdomain.com
DATABASE_URL=your-database-connection-string
```

### Security Checklist
- [ ] Change JWT_SECRET
- [ ] Enable HTTPS only
- [ ] Set up real database
- [ ] Configure CORS for your domain
- [ ] Add rate limiting to `/api/auth/*`
- [ ] Set up backup for activation codes
- [ ] Enable database encryption
- [ ] Configure backups & disaster recovery

---

## 🧪 Testing

### Test Login Flow
1. Go to `/login`
2. Enter any email & password (auto-registers)
3. Should redirect to `/activate`

### Test Activation
1. Generate codes with `npm run generate-codes`
2. Copy a code from `data/activation-codes.json`
3. Go to `/activate`
4. Paste code and submit
5. Should unlock a section & redirect to `/dashboard`

### Test Access Control
1. Go to `/revision/electricity` without activation
2. Should redirect to `/activate` (by middleware)

---

## 🔧 Troubleshooting

### "رمز التفعيل غير صحيح" (Invalid code)
- Check `data/activation-codes.json` exists
- Run `npm run generate-codes` again
- Ensure code is exactly 9 characters

### Middleware not working
- Clear `.next` folder: `rm -rf .next`
- Rebuild: `npm run build`
- Check `src/middleware.ts` is at root of `src/`

### 3D Scene not rendering
- Check browser console for Three.js errors
- Ensure `@react-three/fiber` is installed
- WebGL support required

### WhatsApp button not showing
- Check z-index conflicts with other fixed elements
- Ensure `.env.local` is configured
- Clear browser cache

---

## 📱 Mobile Responsive
✅ Fully responsive design
✅ Touch-friendly buttons & inputs
✅ Mobile-optimized glass effects
✅ WhatsApp button visible on all screens

---

## 🚀 Performance

- **Fast builds**: Next.js 14 optimized
- **3D optimized**: Automatic LOD & performance
- **Image lazy-loading**: Built-in Next.js
- **Code splitting**: Automatic route-based
- **Middleware at Edge**: Minimal latency

---

## 📞 Support

For issues or questions:
- WhatsApp: +201024271405
- Email: support@platform.com

---

**Ready for production! Deploy with confidence.** 🎓
