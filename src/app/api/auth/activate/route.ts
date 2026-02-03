import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { verifyToken, generateToken } from '@/lib/auth';
import { extractTokenFromHeader } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { code, phone } = await req.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'رمز التفعيل مطلوب' },
        { status: 400 }
      );
    }

    // احصل على التوكن
    const authHeader = req.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader || undefined);

    if (!token) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      );
    }

    // تحقق من التوكن
    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'توكن غير صالح' },
        { status: 401 }
      );
    }

    const db = getDatabase();
    const user = db.getUserById(payload.userId);

    if (!user) {
      return NextResponse.json(
        { error: 'المستخدم غير موجود' },
        { status: 404 }
      );
    }

    // تحقق من الكود
    const activationCode = db.getActivationCode(code);
    if (!activationCode) {
      return NextResponse.json(
        { error: 'رمز التفعيل غير صحيح' },
        { status: 400 }
      );
    }

    // ★ المنطق الجديد ★
    // إذا كان الكود مستخدماً بالفعل
    if (activationCode.isUsed) {
      // فقط يمكن استخدام الكود من المستخدم نفسه برقم الهاتف نفسه
      if (activationCode.linkedEmail !== user.email) {
        return NextResponse.json(
          { error: 'رمز التفعيل مستخدم من قبل طالب آخر ولا يمكن استخدامه' },
          { status: 400 }
        );
      }

      // إذا كان نفس المستخدم
      if (activationCode.linkedPhone && phone) {
        if (activationCode.linkedPhone !== phone) {
          return NextResponse.json(
            { error: 'رمز التفعيل مرتبط برقم هاتف آخر' },
            { status: 400 }
          );
        }
      }
    }

    // علّم الكود كمستخدم وربطه برقم الهاتف
    db.markCodeAsUsed(code, user.id, activationCode.unlockedSections, phone, user.email);

    // حدّث بيانات المستخدم - أضف الأقسام الجديدة بدون تكرار
    const newSections = [
      ...new Set([
        ...user.unlockedSections,
        ...activationCode.unlockedSections
      ])
    ];

    const updatedUser = db.updateUser(user.id, {
      phone,
      activatedAt: new Date().toISOString(),
      unlockedSections: newSections,
      activationCodeUsed: code
    });

    if (!updatedUser) {
      return NextResponse.json(
        { error: 'حدث خطأ في تحديث المستخدم' },
        { status: 500 }
      );
    }

    // أنشئ توكن جديد
    const newToken = await generateToken({
      userId: updatedUser.id,
      email: updatedUser.email,
      sections: updatedUser.unlockedSections
    });

    return NextResponse.json(
      {
        success: true,
        message: 'تم تفعيل الحساب بنجاح',
        token: newToken,
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          fullName: updatedUser.fullName,
          phone: updatedUser.phone,
          unlockedSections: updatedUser.unlockedSections,
          activated: true
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Activation error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء التفعيل' },
      { status: 500 }
    );
  }
}
