import { readFileSync, existsSync, writeFileSync } from 'fs';
import path from 'path';

/**
 * Database layer (in production, replace with actual database)
 * Simulates in-memory database with JSON file persistence
 */

interface User {
  id: string;
  email: string;
  password: string;
  createdAt: string;
  activatedAt: string | null;
  unlockedSections: string[];
  activationCodeUsed: string | null;
  // Personal info
  fullName?: string;
  governorate?: string;
  phone?: string;
  parentPhone?: string;
  profileComplete?: boolean;
  // Security info
  deviceId?: string;
  deviceFingerprint?: string;
  lastActiveDevice?: string;
  lastActivityAt?: string;
  activeSessions?: string[]; // Array of active device IDs
  // Activation tracking
  sectionActivations?: Record<string, {
    code: string;
    activatedAt: string;
    activatedFromPhone: string;
    deviceId: string;
  }>;
}

interface ActivationCode {
  code: string;
  isUsed: boolean;
  usedBy: string | null;
  usedAt: string | null;
  unlockedSections: string[];
  // Security info
  linkedPhone?: string; // رقم الهاتف المرتبط به
  linkedDeviceId?: string; // معرف الجهاز الذي تم التفعيل منه
  linkedEmail?: string; // البريد الإلكتروني المرتبط
  activationAttempts?: number; // عدد محاولات التفعيل
  maxAttempts?: number; // الحد الأقصى للمحاولات (مثلاً 5)
}

// In-memory storage (replace with database in production)
class Database {
  private users: Map<string, User> = new Map();
  private activationCodes: Map<string, ActivationCode> = new Map();
  private usersByEmail: Map<string, string> = new Map();

  constructor() {
    this.loadActivationCodes();
    this.loadUsers();
  }

  private loadUsers() {
    try {
      const dataPath = path.join(process.cwd(), 'data', 'users.json');
      if (existsSync(dataPath)) {
        const data = JSON.parse(readFileSync(dataPath, 'utf-8'));
        console.log('[DB] Loading users from file. Found:', data.users.length);
        data.users.forEach((user: User) => {
          this.users.set(user.id, user);
          this.usersByEmail.set(user.email, user.id);
        });
        console.log('[DB] Users loaded into memory. Total:', this.users.size);
      } else {
        console.log('[DB] Users file not found, starting fresh');
      }
    } catch (error) {
      console.log('Error loading users:', error);
    }
  }

  private saveUsers() {
    try {
      const dataPath = path.join(process.cwd(), 'data', 'users.json');
      const usersArray = Array.from(this.users.values());
      writeFileSync(dataPath, JSON.stringify({ users: usersArray }, null, 2));
      console.log('[DB] Users saved to file. Count:', usersArray.length);
    } catch (error) {
      console.error('Error saving users:', error);
    }
  }

  private saveActivationCodes() {
    try {
      const dataPath = path.join(process.cwd(), 'data', 'activation-codes.json');
      const codesArray = Array.from(this.activationCodes.values());
      writeFileSync(dataPath, JSON.stringify({ codes: codesArray }, null, 2));
      console.log('[DB] Activation codes saved to file. Count:', codesArray.length);
    } catch (error) {
      console.error('Error saving activation codes:', error);
    }
  }

  private loadActivationCodes() {
    try {
      const dataPath = path.join(process.cwd(), 'data', 'activation-codes.json');
      if (existsSync(dataPath)) {
        const data = JSON.parse(readFileSync(dataPath, 'utf-8'));
        console.log('[DB] Loading activation codes from file. Total in file:', data.codes.length);
        data.codes.forEach((code: ActivationCode, index: number) => {
          // تخزين الأكواد بصيغة uppercase للبحث المتسق
          const normalizedCode = code.code.trim().toUpperCase();
          this.activationCodes.set(normalizedCode, {
            ...code,
            code: normalizedCode,
            usedAt: code.usedAt
          });
          if (index < 5) { // تسجيل أول 5 أكواد فقط
            console.log(`[DB] Loaded code ${index + 1}:`, normalizedCode);
          }
        });
        console.log('[DB] Activation codes loaded into memory. Total:', this.activationCodes.size);
      } else {
        console.log('[DB] Activation codes file not found');
      }
    } catch (error) {
      console.log('No activation codes file found yet');
    }
  }

  // User operations
  getUserById(id: string): User | null {
    const user = this.users.get(id);
    if (!user) {
      console.log('[DB] User not found by ID:', id, 'Total users in DB:', this.users.size);
    }
    return user || null;
  }

  getUserByEmail(email: string): User | null {
    const id = this.usersByEmail.get(email);
    return id ? this.users.get(id) || null : null;
  }

  createUser(email: string, hashedPassword: string): User;
  createUser(data: Partial<User>): User;
  createUser(emailOrData: string | Partial<User>, hashedPassword?: string): User {
    const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    let user: User;
    if (typeof emailOrData === 'string') {
      // القديم: createUser(email, password)
      user = {
        id,
        email: emailOrData,
        password: hashedPassword || '',
        createdAt: new Date().toISOString(),
        activatedAt: null,
        unlockedSections: [],
        activationCodeUsed: null
      };
    } else {
      // الجديد: createUser({ email, fullName, phone, ... })
      user = {
        id,
        email: emailOrData.email || '',
        password: emailOrData.password || 'temp',
        fullName: emailOrData.fullName,
        phone: emailOrData.phone,
        createdAt: new Date().toISOString(),
        activatedAt: null,
        unlockedSections: emailOrData.unlockedSections || [],
        activationCodeUsed: null
      };
    }
    
    console.log('[DB] Creating user:', id, user.email);
    this.users.set(id, user);
    this.usersByEmail.set(user.email, id);
    this.saveUsers();
    console.log('[DB] User created and saved. Total users:', this.users.size);
    return user;
  }

  updateUser(id: string, updates: Partial<User>): User | null {
    const user = this.users.get(id);
    if (!user) return null;
    
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    this.saveUsers(); // حفظ فوراً
    return updated;
  }

  reloadActivationCodes() {
    console.log('[DB] Reloading activation codes...');
    this.activationCodes.clear();
    this.loadActivationCodes();
  }

  // Activation code operations
  getActivationCode(code: string): ActivationCode | null {
    // البحث بدون تفريق بين الأحرف الكبيرة والصغيرة
    const normalizedCode = code.trim().toUpperCase();
    console.log('[DB] Searching for code:', JSON.stringify(code));
    console.log('[DB] Normalized code:', JSON.stringify(normalizedCode));
    console.log('[DB] Total codes in memory:', this.activationCodes.size);
    const found = this.activationCodes.get(normalizedCode);
    console.log('[DB] Code found:', found ? 'YES' : 'NO');
    if (found) {
      console.log('[DB] Found code details:', { code: found.code, isUsed: found.isUsed, unlockedSections: found.unlockedSections });
    }
    return found || null;
  }

  markCodeAsUsed(code: string, userId: string, sections: string[], phone?: string, email?: string): ActivationCode | null {
    const normalizedCode = code.trim().toUpperCase();
    const codeObj = this.activationCodes.get(normalizedCode);
    if (!codeObj) return null;

    const updated: ActivationCode = {
      ...codeObj,
      isUsed: true,
      usedBy: userId,
      usedAt: codeObj.isUsed ? codeObj.usedAt : new Date().toISOString(), // لا تغير usedAt إذا كان مستخدماً بالفعل
      unlockedSections: sections,
      linkedPhone: phone,
      linkedEmail: email
    };
    this.activationCodes.set(normalizedCode, updated);
    this.saveActivationCodes(); // ← احفظ الفوري!
    return updated;
  }

  validateActivationCode(code: string): { valid: boolean; error?: string } {
    // البحث عن الكود بدون تفريق بين الأحرف الكبيرة والصغيرة
    const normalizedCode = code.trim().toUpperCase();
    const codeObj = this.activationCodes.get(normalizedCode);
    if (!codeObj) {
      return { valid: false, error: 'رمز التفعيل غير صحيح' };
    }
    if (codeObj.isUsed) {
      return { valid: false, error: 'تم استخدام هذا الرمز بالفعل' };
    }
    return { valid: true };
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  getAllActivationCodes(): ActivationCode[] {
    return Array.from(this.activationCodes.values());
  }
}

// Singleton instance
let dbInstance: Database | null = null;

export function getDatabase(): Database {
  if (!dbInstance) {
    dbInstance = new Database();
  }
  return dbInstance;
}

export function reloadDatabase(): Database {
  dbInstance = new Database();
  return dbInstance;
}

export type { User, ActivationCode };
