#!/usr/bin/env python3
import requests
import json
import time

BASE_URL = "http://localhost:3000/api/auth"

# Test data
CODE = "N%YR6YKIN"
PHONE = "01024271405"
NAME = "أحمد محمود"

print("=" * 60)
print("TEST: Student Registration and Code Activation")
print("=" * 60)

# Step 1: Validate code
print("\n1️⃣ Validating activation code...")
try:
    res = requests.post(f"{BASE_URL}/validate-code", json={"code": CODE})
    print(f"Response: {res.status_code}")
    print(f"Data: {json.dumps(res.json(), ensure_ascii=False, indent=2)}")
except Exception as e:
    print(f"❌ Error: {e}")

# Step 2: Register user
print("\n2️⃣ Registering new student...")
try:
    res = requests.post(f"{BASE_URL}/register", json={"name": NAME, "phone": PHONE})
    print(f"Response: {res.status_code}")
    data = res.json()
    print(f"Data: {json.dumps(data, ensure_ascii=False, indent=2)}")
    token = data.get("token")
    user = data.get("user")
except Exception as e:
    print(f"❌ Error: {e}")
    token = None

# Step 3: Activate code
if token:
    print(f"\n3️⃣ Activating code with token...")
    try:
        headers = {"Authorization": f"Bearer {token}"}
        res = requests.post(f"{BASE_URL}/activate", 
                          json={"code": CODE, "phone": PHONE},
                          headers=headers)
        print(f"Response: {res.status_code}")
        print(f"Data: {json.dumps(res.json(), ensure_ascii=False, indent=2)}")
    except Exception as e:
        print(f"❌ Error: {e}")

# Step 4: Check users.json
print("\n4️⃣ Checking users.json...")
time.sleep(1)
try:
    with open("data/users.json", "r", encoding="utf-8") as f:
        users_data = json.load(f)
        for user in users_data.get("users", []):
            print(f"\nUser ID: {user.get('id')}")
            print(f"Name: {user.get('fullName')}")
            print(f"Email: {user.get('email')}")
            print(f"Phone: {user.get('phone')}")
            print(f"Code Used: {user.get('activationCodeUsed')}")
except Exception as e:
    print(f"❌ Error reading users.json: {e}")

# Step 5: Check activation-codes.json
print("\n5️⃣ Checking activation-codes.json...")
try:
    with open("data/activation-codes.json", "r", encoding="utf-8") as f:
        codes_data = json.load(f)
        for code_obj in codes_data.get("codes", []):
            if code_obj.get("code") == CODE:
                print(f"\nCode: {code_obj.get('code')}")
                print(f"Is Used: {code_obj.get('isUsed')}")
                print(f"Used By: {code_obj.get('usedBy')}")
                print(f"Used At: {code_obj.get('usedAt')}")
                print(f"Linked Phone: {code_obj.get('linkedPhone')}")
                print(f"Linked Email: {code_obj.get('linkedEmail')}")
except Exception as e:
    print(f"❌ Error reading activation-codes.json: {e}")

print("\n" + "=" * 60)
