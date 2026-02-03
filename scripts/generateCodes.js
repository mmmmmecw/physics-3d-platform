const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

/**
 * Generate activation codes
 * 2000 codes for Electricity (الكهربية)
 * 2000 codes for Modern Physics (الفيزياء الحديثة)
 * Each code: 9 characters with uppercase, lowercase, numbers, special chars
 */

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SPECIAL = '@#$%&!';
const ALL_CHARS = UPPERCASE + LOWERCASE + NUMBERS + SPECIAL;

function generateRandomCode() {
  let code = '';
  const charArray = [];

  // Ensure at least one character from each category
  charArray.push(UPPERCASE[Math.floor(Math.random() * UPPERCASE.length)]);
  charArray.push(LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)]);
  charArray.push(NUMBERS[Math.floor(Math.random() * NUMBERS.length)]);
  charArray.push(SPECIAL[Math.floor(Math.random() * SPECIAL.length)]);

  // Fill remaining 5 characters randomly
  for (let i = 4; i < 9; i++) {
    charArray.push(ALL_CHARS[Math.floor(Math.random() * ALL_CHARS.length)]);
  }

  // Shuffle the array
  for (let i = charArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [charArray[i], charArray[j]] = [charArray[j], charArray[i]];
  }

  return charArray.join('');
}

function generateCodes(count = 2000, section = 'electricity') {
  const codes = [];
  const usedCodes = new Set();

  console.log(`🔐 Generating ${count} unique activation codes for ${section}...`);

  let attempts = 0;
  const maxAttempts = count * 10;

  while (codes.length < count && attempts < maxAttempts) {
    const newCode = generateRandomCode();

    if (!usedCodes.has(newCode)) {
      usedCodes.add(newCode);
      codes.push({
        code: newCode,
        isUsed: false,
        usedBy: null,
        usedAt: null,
        unlockedSections: [section] // قسم واحد فقط
      });
    }

    attempts++;

    // Progress indicator
    if (codes.length % 500 === 0) {
      console.log(`✓ Generated ${codes.length}/${count} codes`);
    }
  }

  if (codes.length < count) {
    console.warn(`⚠️ Only generated ${codes.length} unique codes after ${attempts} attempts`);
  }

  return codes.slice(0, count);
}

function saveToJSON(codes) {
  const outputDir = path.join(__dirname, '..', 'data');
  
  // Create data directory if it doesn't exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'activation-codes.json');

  const data = {
    generatedAt: new Date().toISOString(),
    totalCodes: codes.length,
    codes: codes
  };

  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
  console.log(`\n✅ Activation codes saved to: ${outputPath}`);
  console.log(`📊 Total codes: ${codes.length}`);

  return outputPath;
}

function saveToCSV(codes) {
  const outputDir = path.join(__dirname, '..', 'data');
  const outputPath = path.join(outputDir, 'activation-codes.csv');

  let csv = 'CODE,IS_USED,USED_BY,USED_AT,UNLOCKED_SECTIONS\n';
  
  codes.forEach(code => {
    csv += `${code.code},${code.isUsed},${code.usedBy || ''},${code.usedAt || ''},${code.unlockedSections.join('|')}\n`;
  });

  fs.writeFileSync(outputPath, csv);
  console.log(`✅ CSV backup saved to: ${outputPath}`);
}

// Main execution
console.log('🚀 Starting code generation...\n');

const electricityCodes = generateCodes(2000, 'electricity');
const modernCodes = generateCodes(2000, 'modern');
const allCodes = [...electricityCodes, ...modernCodes];

const jsonPath = saveToJSON(allCodes);
saveToCSV(allCodes);

console.log('\n📋 Code Distribution:');
console.log(`   - الكهربية (Electricity): 2000 codes`);
console.log(`   - الفيزياء الحديثة (Modern Physics): 2000 codes`);
console.log(`   - Total: 4000 codes\n`);
console.log('🎉 Code generation complete!');
console.log('💡 Import activation-codes.json into your database');
