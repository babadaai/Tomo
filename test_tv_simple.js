const BASE_URL = 'http://localhost:4000/api/v1';

async function testTrekkingAndVisa() {
    console.log('--- Starting Trekking & Visa API Tests (No Auth) ---');

    await testTrekking();
    await testVisa();

    console.log('\n--- All Tests Completed ---');
}

async function testTrekking() {
    let id;
    const url = `${BASE_URL}/trek`;
    console.log('\n[TREKKING] Testing CRD...');

    // 1. Create
    try {
        const formData = new FormData();
        formData.append("title", "Test Trek " + Date.now());
        formData.append("duration", "5"); // Changed to Number string
        formData.append("difficulty", "Easy");
        formData.append("price", "500");
        formData.append("description", "A test trek");

        const res = await fetch(url, { method: 'POST', body: formData });
        const data = await res.json();

        if (res.status === 201) {
            id = data.data._id;
            console.log('✅ Created Trekking. ID:', id);
        } else {
            console.error('❌ Trekking Creation Failed:', data);
            return;
        }
    } catch (e) { console.error('❌ Trekking Create Error:', e.message); return; }

    // 2. Read (Get All)
    try {
        const res = await fetch(url);
        const data = await res.json();
        const found = data.find(i => i._id === id);
        if (found) console.log('✅ Verified: Trekking found in list.');
        else console.error('❌ Error: Trekking not found in list.');
    } catch (e) { console.error('❌ Trekking Read Error:', e.message); }

    // 3. Delete
    try {
        const res = await fetch(`${url}/${id}`, { method: 'DELETE' });
        const data = await res.json();
        if (res.status === 200) console.log('✅ Deleted Trekking:', data.message);
        else console.error('❌ Trekking Delete Failed:', data);

        // Verify gone
        const res2 = await fetch(url);
        const data2 = await res2.json();
        if (!data2.find(i => i._id === id)) console.log('✅ Verified: Trekking is gone.');
        else console.error('❌ Error: Trekking still exists.');

    } catch (e) { console.error('❌ Trekking Delete Error:', e.message); }
}

async function testVisa() {
    let id;
    const url = `${BASE_URL}/visa`;
    console.log('\n[VISA] Testing CRD...');

    // 1. Create
    try {
        const formData = new FormData();
        formData.append("countryName", "Test Country " + Date.now());
        formData.append("countryCode", "TC"); // Added required field
        // Add other required fields if any (based on model only countryName appeared strictly required in controller checks)
        // Controller checks: countryName. 

        const res = await fetch(url, { method: 'POST', body: formData });
        const data = await res.json();

        if (res.status === 201) {
            id = data.data._id;
            console.log('✅ Created Visa. ID:', id);
        } else {
            console.error('❌ Visa Creation Failed:', data);
            return;
        }
    } catch (e) { console.error('❌ Visa Create Error:', e.message); return; }

    // 2. Read (Get All)
    try {
        const res = await fetch(url);
        const data = await res.json();
        // Check for bug fix: data should be an array, not an object or null
        if (Array.isArray(data)) {
            const found = data.find(i => i._id === id);
            if (found) console.log('✅ Verified: Visa found in list.');
            else console.error('❌ Error: Visa not found in list.');
        } else {
            console.error('❌ Error: Get Visa response is not an array. Bug might persist.', data);
        }
    } catch (e) { console.error('❌ Visa Read Error:', e.message); }

    // 3. Delete
    try {
        const res = await fetch(`${url}/${id}`, { method: 'DELETE' });
        const data = await res.json();
        if (res.status === 200) console.log('✅ Deleted Visa:', data.message);
        else console.error('❌ Visa Delete Failed:', data);

        // Verify gone
        const res2 = await fetch(url);
        const data2 = await res2.json();
        if (!data2.find(i => i._id === id)) console.log('✅ Verified: Visa is gone.');
        else console.error('❌ Error: Visa still exists.');

    } catch (e) { console.error('❌ Visa Delete Error:', e.message); }
}

testTrekkingAndVisa();
