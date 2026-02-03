# ⚡ Quick Reference - Physics Platform

## 🚀 Start In 30 Seconds

```bash
npm install
npm run generate-codes
npm run dev
```

Then visit `http://localhost:3000`

---

## 🔐 Test Credentials

### Generate a code:
```bash
node scripts/generateCodes.js
```

### Find a code:
Look in `data/activation-codes.json` - grab any code that shows `"isUsed": false`

### Test Flow:
1. **Login**: Any email + password
2. **Activate**: Paste the code from `activation-codes.json`
3. **Access**: Browse content

---

## 📁 Key Files

| Purpose | File |
|---------|------|
| Login page | `src/app/login/page.tsx` |
| Activation page | `src/app/activate/page.tsx` |
| Dashboard | `src/app/dashboard/page.tsx` |
| Routes | `src/middleware.ts` |
| UI Components | `src/components/glass/GlassComponents.tsx` |
| WhatsApp Button | `src/components/WhatsAppButton.tsx` |
| Auth Logic | `src/lib/auth.ts` |
| Database | `src/lib/database.ts` |
| Content Data | `src/lib/contentStructure.ts` |

---

## 🎯 API Endpoints

### Login
```
POST /api/auth/login
Body: { email, password }
```

### Activate
```
POST /api/auth/activate
Headers: Authorization: Bearer TOKEN
Body: { code }
```

---

## 🛑 Protected Routes

- `/dashboard` - Requires login
- `/revision/:section` - Requires login + section access
- `/revision/:section/:chapter` - Requires login + section access

---

## 🎨 Customize

### Change Colors
Edit `src/styles/globals.css`:
```css
--primary: #00d4ff;    /* Cyan */
--secondary: #ff006e;  /* Pink */
--accent: #8338ec;     /* Purple */
```

### Change WhatsApp
Edit `src/components/WhatsAppButton.tsx`:
```typescript
phoneNumber="201024271405"
message="Your message here"
```

### Add Content
Edit `src/lib/contentStructure.ts`:
- Add chapters
- Add videos
- Update sections

---

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Code not working | Ensure code is exactly 9 chars, run `npm run generate-codes` |
| 3D not rendering | Check browser console, requires WebGL |
| Middleware blocking | Clear `.next` folder and rebuild |
| Layout issues | Ensure `globals.css` is imported in `layout.tsx` |
| WhatsApp button missing | Check z-index, clear cache |

---

## 📦 Environment

Create `.env.local`:
```
JWT_SECRET=your-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## 🧪 Test Features

- [ ] Register account
- [ ] Login successfully
- [ ] See activation page
- [ ] Activate with code
- [ ] Access dashboard
- [ ] Click section
- [ ] View chapters
- [ ] WhatsApp button works

---

## 📊 Content Structure

```
Comprehensive Revision
├── Electricity (250 EGP)
│   ├── Charges (3 videos)
│   ├── Potential (2 videos)
│   ├── Current (2 videos)
│   └── Circuits (2 videos)
└── Modern Physics (250 EGP)
    ├── Light (2 videos)
    ├── Atoms (2 videos)
    ├── Radioactivity (2 videos)
    └── Energy (2 videos)
```

---

## 🔒 Security Checklist

- ✅ JWT tokens implemented
- ✅ Passwords hashed
- ✅ Middleware protection
- ✅ One-time codes
- ✅ Server validation
- ✅ No client-side trust

---

## 💾 Data Storage

Currently: In-memory + JSON file  
For production: Replace `src/lib/database.ts` with:
- PostgreSQL
- MongoDB
- Firebase
- Supabase

---

## 🎬 Deploy to Vercel

```bash
vercel deploy
```

Set these environment variables in Vercel dashboard:
- `JWT_SECRET`
- `NEXT_PUBLIC_API_URL`

---

## 📞 API Response Formats

### Success
```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
```

### Error
```json
{
  "error": "Error message"
}
```

---

**Everything is ready to run and deploy! 🚀**
