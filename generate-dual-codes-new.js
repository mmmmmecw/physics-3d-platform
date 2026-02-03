const fs = require('fs');

function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let code = '';
  for (let i = 0; i < 10; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

const data = JSON.parse(fs.readFileSync('data/activation-codes.json', 'utf8'));

// إنشاء 2000 كود جديد
for (let i = 0; i < 2000; i++) {
  let code;
  do {
    code = generateCode();
  } while (data.codes.some(c => c.code === code)); // التأكد من عدم التكرار

  data.codes.push({
    code: code,
    isUsed: false,
    usedBy: null,
    usedAt: null,
    unlockedSections: ['electricity', 'modern-physics']
  });
}

fs.writeFileSync('data/activation-codes.json', JSON.stringify(data, null, 2));
console.log('تم إنشاء 2000 كود جديد يفعل كلا القسمين!');
console.log('إجمالي الأكواد الآن:', data.codes.length);