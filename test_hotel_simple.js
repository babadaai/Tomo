const BASE_URL = 'http://localhost:4000/api/v1/hotel';

async function testHotelSimple() {
    let hotelId;

    console.log('--- Starting Hotel API Simple Test (No Auth) ---');

    // 1. Create Hotel
    try {
        console.log('\n1. Creating Hotel (POST)...');
        const formData = new FormData();
        formData.append("name", "Simple Test Hotel " + Date.now());
        formData.append("location", "Simple City");
        formData.append("price", "99");
        formData.append("description", "A simple test hotel");

        const createRes = await fetch(BASE_URL, {
            method: 'POST',
            body: formData
        });

        console.log('   Create Status:', createRes.status);
        const createData = await createRes.json();

        if (createRes.status === 201) {
            hotelId = createData.data._id;
            console.log('✅ Hotel Created. ID:', hotelId);
        } else {
            console.error('❌ Creation Failed:', createData);
            return;
        }

    } catch (error) {
        console.error('❌ Create Error:', error.message);
        return;
    }

    // 2. Delete Hotel
    if (hotelId) {
        try {
            console.log(`\n2. Deleting Hotel ${hotelId} (DELETE)...`);
            const deleteRes = await fetch(`${BASE_URL}/${hotelId}`, {
                method: 'DELETE'
            });

            console.log('   Delete Status:', deleteRes.status);
            const deleteData = await deleteRes.json();

            if (deleteRes.status === 200) {
                console.log('✅ Delete Successful:', deleteData.message);
            } else {
                console.error('❌ Delete Failed:', deleteData);
            }

            // 3. Verify
            console.log('\n3. Verifying Deletion (GET)...');
            const getRes = await fetch(BASE_URL);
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

    console.log('\n--- Test Completed ---');
}

testHotelSimple();
