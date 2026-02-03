const fs = require('fs');

// Check the latest user
const usersData = JSON.parse(fs.readFileSync('data/users.json', 'utf-8'));
const lastUser = usersData.users[usersData.users.length - 1];

console.log('\n✨ LATEST USER DATA:\n');
console.log(`  ID: ${lastUser.id}`);
console.log(`  Full Name: "${lastUser.fullName}"`);
console.log(`  Email: ${lastUser.email}`);
console.log(`  Phone: ${lastUser.phone}`);
console.log(`  Code Used: ${lastUser.activationCodeUsed}`);
console.log('\n');
