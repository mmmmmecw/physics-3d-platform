import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import {
  hashPassword,
  comparePassword,
  generateToken,
  isValidEmail,
  isValidPassword
} from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'البريد الإلكتروني وكلمة المرور مطلوبان' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'صيغة البريد الإلكتروني غير صحيحة' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    let user = db.getUserByEmail(email);

    if (!user) {
      // Register new user
      if (!isValidPassword(password)) {
        return NextResponse.json(
          { error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' },
          { status: 400 }
        );
      }

      const hashedPassword = await hashPassword(password);
      user = db.createUser(email, hashedPassword);
    } else {
      // Verify password
      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        return NextResponse.json(
          { error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' },
          { status: 401 }
        );
      }
    }

    // Generate token
    console.log('[LOGIN] Creating token for user:', user.id, user.email);
    const token = await generateToken({
      userId: user.id,
      email: user.email,
      sections: user.unlockedSections
    });
    console.log('[LOGIN] Token created successfully');

    return NextResponse.json(
      {
        success: true,
        message: 'تم تسجيل الدخول بنجاح',
        token,
        user: {
          id: user.id,
          email: user.email,
          unlockedSections: user.unlockedSections,
          activated: user.activatedAt !== null
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء تسجيل الدخول' },
      { status: 500 }
    );
  }
}
