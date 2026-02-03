const fs = require('fs');
const path = require('path');

// قراءة الأكواد الموجودة
const codesPath = path.join(__dirname, 'data', 'activation-codes.csv');
let existingCodes = '';
if (fs.existsSync(codesPath)) {
  existingCodes = fs.readFileSync(codesPath, 'utf-8');
}

// دالة توليد كود عشوائي
function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&';
  let code = '';
  for (let i = 0; i < 9; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// التحقق من عدم تكرار الكود
function isCodeUnique(code, existingText) {
  return !existingText.includes(`${code},`);
}

// إنشاء 2000 كود جديد للكهربيه والحديثة
console.log('🚀 جاري إنشاء 2000 كود للكهربيه + الحديثة...\n');
let newCodes = [];
let attempts = 0;
const maxAttempts = 50000;

while (newCodes.length < 2000 && attempts < maxAttempts) {
  const code = generateCode();
  if (isCodeUnique(code, existingCodes) && !newCodes.includes(code)) {
    newCodes.push(code);
    if (newCodes.length % 200 === 0) {
      console.log(`✓ تم إنشاء ${newCodes.length} كود`);
    }
  }
  attempts++;
}

console.log(`\n✅ تم إنشاء ${newCodes.length} كود بنجاح\n`);

// تحويل الأكواد إلى صيغة CSV
const csvLines = newCodes.map(code => 
  `${code},false,,,electricity|modern`
);

// إضافة الأكواد الجديدة إلى الملف
const newContent = existingCodes + csvLines.join('\n') + '\n';
fs.writeFileSync(codesPath, newContent, 'utf-8');

console.log(`📝 تم حفظ ${newCodes.length} كود في activation-codes.csv`);
console.log(`📊 إجمالي الأكواد الآن: ${newContent.trim().split('\n').length - 1} كود`);
console.log('\n✨ اكتمل! الأكواد الجديدة تفعّل الكهربيه والحديثة معاً');
