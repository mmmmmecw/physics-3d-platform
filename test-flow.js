const http = require('http');

function makeRequest(method, path, data, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const bodyStr = data ? JSON.stringify(data) : '';
    const options = {
      hostname: 'localhost',
      port: 3000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(bodyStr),
        ...extraHeaders
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: body ? JSON.parse(body) : null
        });
      });
    });

    req.on('error', reject);
    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

async function test() {
  const CODE = 'N%YR6YKIN';
  const PHONE = '01024271405';
  const NAME = 'علي محمود';

  console.log('\n========== REGISTRATION TEST ==========\n');

  // Step 1: Validate code
  console.log('1. Validating code...');
  let res = await makeRequest('POST', '/api/auth/validate-code', { code: CODE });
  console.log(`   Status: ${res.status}`);
  console.log(`   Result:`, JSON.stringify(res.body, null, 2));

  // Step 2: Register
  console.log('\n2. Registering user...');
  res = await makeRequest('POST', '/api/auth/register', { name: NAME, phone: PHONE });
  console.log(`   Status: ${res.status}`);
  const userData = res.body;
  console.log(`   User:`, {
    id: userData.user?.id,
    fullName: userData.user?.fullName,
    email: userData.user?.email,
    phone: userData.user?.phone
  });
  const token = userData.token;

  // Step 3: Activate
  if (token) {
    console.log('\n3. Activating code...');
    res = await makeRequest('POST', '/api/auth/activate', 
      { code: CODE, phone: PHONE },
      { 'Authorization': `Bearer ${token}` }
    );
    console.log(`   Status: ${res.status}`);
    console.log(`   Result:`, JSON.stringify(res.body, null, 2));
  }

  // Step 4: Check database
  console.log('\n4. Checking database...');
  const fs = require('fs');
  const path = require('path');
  
  setTimeout(() => {
    const usersData = JSON.parse(fs.readFileSync('data/users.json', 'utf-8'));
    console.log(`   Users count: ${usersData.users.length}`);
    if (usersData.users.length > 0) {
      const user = usersData.users[0];
      console.log(`   User fullName: "${user.fullName}"`);
      console.log(`   User email: ${user.email}`);
      console.log(`   User phone: ${user.phone}`);
      console.log(`   Code used: ${user.activationCodeUsed}`);
    }

    const codesData = JSON.parse(fs.readFileSync('data/activation-codes.json', 'utf-8'));
    const usedCode = codesData.codes.find(c => c.code === CODE);
    if (usedCode) {
      console.log(`\n   Code "${CODE}":`,
        `isUsed=${usedCode.isUsed}`,
        `linkedPhone=${usedCode.linkedPhone}`,
        `linkedEmail=${usedCode.linkedEmail}`
      );
    }
    console.log('\n========== END TEST ==========\n');
  }, 1000);
}

test().catch(console.error);
