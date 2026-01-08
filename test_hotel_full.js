const BASE_URL = 'http://localhost:4000/api/v1';

async function testHotelFlow() {
    let token;
    let hotelId;

    console.log('--- Starting Full Hotel API Test (Auth -> Create -> Delete) ---');

    // 1. Login (or Register if needed)
    // The controller says: "Only one admin allowed". 
    // So we should try to login. If login fails because user doesn't exist, we try to register.
    // If login fails because of wrong password, we have a problem (we don't know the password).
    // Let's assume a default test credential or try to piggyback on existing one?
    // Actually, let's try to login with a "testadmin" / "password123".

    // Note: If the real admin exists with different creds, this will fail.
    // But this involves "Debugging/Dev" environment usually.

    const adminCreds = {
        username: "testadmin",
        password: "password123"
    };

    console.log('\n1. Attempting Login/Register...');
    try {
        let loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(adminCreds)
        });

        if (loginRes.status === 200) {
            const data = await loginRes.json();
            token = data.token;
            console.log('✅ Login Successful');
        } else {
            console.log('   Login failed (likely invalid creds or user not found). Status:', loginRes.status);
            // Try register
            console.log('   Attempting to Register new admin...');
            const regRes = await fetch(`${BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(adminCreds)
            });

            if (regRes.status === 201) {
                const data = await regRes.json();
                token = data.token;
                console.log('✅ Registration Successful');
            } else {
                const data = await regRes.json();
                console.error('❌ Registration Failed:', data.message);
                if (data.message.includes("Only one admin allowed")) {
                    console.log("   CRITICAL: Admin exists and we don't have credentials. Cannot proceed with automated test requiring Auth.");
                    return;
                }
            }
        }
    } catch (error) {
        console.error('❌ Auth Verification Failed:', error.message);
        return;
    }

    if (!token) {
        console.error('❌ No token obtained. Aborting tests.');
        return;
    }

    // 2. Create Hotel
    try {
        console.log('\n2. Creating Hotel (POST)...');
        // Needs FormData
        // Node's native fetch might support FormData depending on version, 
        // but constructing multipart bodies manually is pain without 'form-data' package in older nodes.
        // Node 24 support FormData standard.

        const formData = new FormData();
        formData.append("name", "Automated Test Hotel " + Date.now());
        formData.append("location", "Test City");
        formData.append("price", "200");
        formData.append("description", "Temporary test hotel");

        const createRes = await fetch(`${BASE_URL}/hotel`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
                // Content-Type header not needed for FormData, fetch sets it with boundary
            },
            body: formData
        });

        console.log('   Create Request Status:', createRes.status);
        const createData = await createRes.json();

        if (createRes.status === 201) {
            hotelId = createData.data._id;
            console.log('✅ Hotel Created. ID:', hotelId);
        } else {
            console.error('❌ Creation Failed:', createData);
        }

    } catch (error) {
        console.error('❌ Create Error:', error.message);
    }

    // 3. Delete Hotel
    if (hotelId) {
        try {
            console.log(`\n3. Deleting Hotel ${hotelId} (DELETE)...`);
            const deleteRes = await fetch(`${BASE_URL}/hotel/${hotelId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            console.log('   Delete Request Status:', deleteRes.status);
            const deleteData = await deleteRes.json();

            if (deleteRes.status === 200) {
                console.log('✅ Delete Successful:', deleteData.message);
            } else {
                console.error('❌ Delete Failed:', deleteData);
            }

            // Verify
            console.log('\n4. Verifying Deletion (GET)...');
            const getRes = await fetch(`${BASE_URL}/hotel`);
            const hotels = await getRes.json();
            const found = hotels.find(h => h._id === hotelId);
            if (!found) {
                console.log('✅ Verified: Hotel is gone from list.');
            } else {
                console.error('❌ Error: Hotel still found in list.');
            }

        } catch (error) {
            console.error('❌ Delete Verification Error:', error.message);
        }
    }

    console.log('\n--- Test Sequence Completed ---');
}

testHotelFlow();
