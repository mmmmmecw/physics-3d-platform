const fs = require('fs');
const path = require('path');

console.log('\n=== DATABASE CHECK ===\n');

// Check users.json
try {
  const usersPath = path.join(process.cwd(), 'data', 'users.json');
  const usersData = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
  console.log('📋 Users in database:');
  usersData.users.forEach(user => {
    console.log(`\n  ID: ${user.id}`);
    console.log(`  Name: ${user.fullName || '(no name)'}`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Phone: ${user.phone}`);
    console.log(`  Code Used: ${user.activationCodeUsed}`);
  });
  console.log(`\n  Total: ${usersData.users.length} users`);
} catch (e) {
  console.error('Error reading users.json:', e.message);
}

// Check activation-codes.json
try {
  const codesPath = path.join(process.cwd(), 'data', 'activation-codes.json');
  const codesData = JSON.parse(fs.readFileSync(codesPath, 'utf-8'));
  const usedCodes = codesData.codes.filter(c => c.isUsed);
  console.log(`\n📝 Used codes: ${usedCodes.length}`);
  usedCodes.slice(0, 3).forEach(code => {
    console.log(`\n  Code: ${code.code}`);
    console.log(`  Linked Phone: ${code.linkedPhone}`);
    console.log(`  Linked Email: ${code.linkedEmail}`);
  });
} catch (e) {
  console.error('Error reading activation-codes.json:', e.message);
}

console.log('\n=== END CHECK ===\n');
