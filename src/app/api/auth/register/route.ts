import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { generateToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { name, phone } = await req.json();

    // Validate inputs
    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json(
        { error: 'الاسم مطلوب' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string') {
      return NextResponse.json(
        { error: 'رقم الهاتف مطلوب' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    // أنشئ بريد تلقائي بناءً على الاسم والرقم
    const autoEmail = `student_${Date.now()}@physics.local`;

    // تحقق من أن البريد لا يوجد بالفعل
    const existingUser = db.getUserByEmail(autoEmail);
    if (existingUser) {
      return NextResponse.json(
        { error: 'حدث خطأ في إنشاء الحساب' },
        { status: 400 }
      );
    }

    // أنشئ مستخدم جديد
    const newUser = db.createUser({
      email: autoEmail,
      fullName: name.trim(),
      phone,
      password: 'temp',
      unlockedSections: []
    });

    if (!newUser) {
      return NextResponse.json(
        { error: 'حدث خطأ في إنشاء الحساب' },
        { status: 500 }
      );
    }

    // أنشئ token
    const token = await generateToken({
      userId: newUser.id,
      email: newUser.email,
      sections: newUser.unlockedSections
    });

    return NextResponse.json(
      {
        success: true,
        message: 'تم إنشاء الحساب بنجاح',
        token,
        user: {
          id: newUser.id,
          email: newUser.email,
          fullName: newUser.fullName,
          phone: newUser.phone,
          unlockedSections: newUser.unlockedSections
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في التسجيل' },
      { status: 500 }
    );
  }
}
