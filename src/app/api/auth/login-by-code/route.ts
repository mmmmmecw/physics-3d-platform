import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { generateToken } from '@/lib/auth';
import { validateEgyptianPhone } from '@/utils/phoneValidator';

export async function POST(req: NextRequest) {
  try {
    const { phone, code } = await req.json();

    // Validate phone
    if (!phone || typeof phone !== 'string') {
      return NextResponse.json(
        { error: 'رقم الهاتف مطلوب' },
        { status: 400 }
      );
    }

    const phoneValidation = validateEgyptianPhone(phone);
    if (!phoneValidation.valid) {
      return NextResponse.json(
        { error: phoneValidation.error || 'رقم الهاتف غير صحيح' },
        { status: 400 }
      );
    }

    const normalizedPhone = phoneValidation.normalized;

    // Validate code
    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'رمز التفعيل مطلوب' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    // البحث عن الكود
    const activationCode = db.getActivationCode(code);
    if (!activationCode) {
      return NextResponse.json(
        { error: 'رمز التفعيل غير صحيح' },
        { status: 400 }
      );
    }

    // التحقق من أن الكود مستخدم (طالب قديم)
    if (!activationCode.isUsed) {
      return NextResponse.json(
        { error: 'هذا الكود لم يُستخدم من قبل. هل أنت طالب جديد؟ اذهب إلى صفحة التسجيل' },
        { status: 400 }
      );
    }

    // التحقق من أن رقم الهاتف يطابق
    if (activationCode.linkedPhone !== normalizedPhone) {
      return NextResponse.json(
        { error: 'رقم الهاتف أو الكود غير صحيح' },
        { status: 400 }
      );
    }

    // البحث عن المستخدم برقم الهاتف والبريد
    const user = db.getUserByEmail(activationCode.linkedEmail || '');
    if (!user) {
      return NextResponse.json(
        { error: 'المستخدم غير موجود' },
        { status: 404 }
      );
    }

    // تحقق من أن رقم الهاتف يطابق
    if (user.phone !== normalizedPhone) {
      return NextResponse.json(
        { error: 'رقم الهاتف غير متطابق' },
        { status: 400 }
      );
    }

    // أنشئ توكن جديد
    const token = await generateToken({
      userId: user.id,
      email: user.email,
      sections: user.unlockedSections
    });

    return NextResponse.json(
      {
        success: true,
        message: 'تم تسجيل الدخول بنجاح',
        token,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          phone: user.phone,
          unlockedSections: user.unlockedSections
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login by code error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في تسجيل الدخول' },
      { status: 500 }
    );
  }
}
