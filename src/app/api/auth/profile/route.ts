import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { verifyToken } from '@/lib/auth';
import { extractTokenFromHeader } from '@/lib/auth';

export async function PUT(req: NextRequest) {
  try {
    const { fullName, governorate, phone, parentPhone } = await req.json();

    // Validate input
    if (!fullName || !governorate || !phone || !parentPhone) {
      return NextResponse.json(
        { error: 'جميع الحقول مطلوبة' },
        { status: 400 }
      );
    }

    // Get auth token
    const authHeader = req.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader || undefined);

    if (!token) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      );
    }

    // Verify token
    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'رمز غير صالح' },
        { status: 401 }
      );
    }

    // Get user and update
    const db = getDatabase();
    const user = db.getUserById(payload.userId);

    if (!user) {
      return NextResponse.json(
        { error: 'المستخدم غير موجود' },
        { status: 404 }
      );
    }

    // Update user profile
    const updatedUser = db.updateUser(user.id, {
      fullName,
      governorate,
      phone,
      parentPhone,
      profileComplete: true
    });

    if (!updatedUser) {
      return NextResponse.json(
        { error: 'خطأ في تحديث الملف الشخصي' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'تم حفظ بيانات الملف الشخصي بنجاح',
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          fullName: updatedUser.fullName,
          governorate: updatedUser.governorate,
          unlockedSections: updatedUser.unlockedSections
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في تحديث الملف الشخصي' },
      { status: 500 }
    );
  }
}
