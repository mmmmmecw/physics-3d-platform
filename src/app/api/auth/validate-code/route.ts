import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'رمز التفعيل مطلوب' },
        { status: 400 }
      );
    }

    console.log('[VALIDATE-CODE] Input code:', JSON.stringify(code));
    console.log('[VALIDATE-CODE] Code length:', code.length);
    console.log('[VALIDATE-CODE] Code trimmed:', JSON.stringify(code.trim()));

    const db = getDatabase();

    // التحقق من وجود الكود
    const activationCode = db.getActivationCode(code);
    console.log('[VALIDATE-CODE] Found code:', activationCode ? 'YES' : 'NO');
    if (activationCode) {
      console.log('[VALIDATE-CODE] Code details:', {
        code: activationCode.code,
        isUsed: activationCode.isUsed,
        unlockedSections: activationCode.unlockedSections
      });
    }

    if (!activationCode) {
      return NextResponse.json(
        { error: 'رمز التفعيل غير صحيح' },
        { status: 400 }
      );
    }

    // التحقق من أن الكود لم يُستخدم من قبل
    if (activationCode.isUsed) {
      return NextResponse.json(
        { error: 'رمز التفعيل مستخدم بالفعل ولا يمكن استخدامه مرة أخرى' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { valid: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Code validation error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في التحقق من الرمز' },
      { status: 500 }
    );
  }
}
