const BASE_URL = 'http://localhost:4000/api/v1/car-rent';

async function testCarRentalAPI() {
    let carId;

    console.log('--- Starting Car Rental API Tests (using fetch) ---');

    // 1. Test POST (Create)
    try {
        console.log('\n1. Testing POST / (Create Car)...');
        const newCar = {
            carName: "Test Car " + Date.now(),
            brand: "Test Brand",
            modelYear: 2024,
            transmission: "Automatic",
            fuelType: "Electric",
            seats: 5,
            price: {
                perDay: 100,
                perWeek: 600
            }
        };

        const createRes = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCar)
        });

        console.log('✅ POST Status:', createRes.status);
        const createData = await createRes.json();

        if (createData.success) {
            carId = createData.data._id;
            console.log('   Created Car ID:', carId);
        } else {
            console.error('   POST response success was false:', createData);
        }

    } catch (error) {
        console.error('❌ POST Failed:', error.message);
    }

    // 2. Test GET (List)
    try {
        console.log('\n2. Testing GET / (List Cars)...');
        const getRes = await fetch(BASE_URL);
        console.log('✅ GET Status:', getRes.status);
        const getData = await getRes.json();
        console.log('   Number of cars retrieved:', getData.length);

        // Verify the created car is in the list
        if (carId) {
            const found = getData.find(c => c._id === carId);
            if (found) {
                console.log('   ✅ verified created car is in the list.');
            } else {
                console.error('   ❌ Create car NOT found in list.');
            }
        }
    } catch (error) {
        console.error('❌ GET Failed:', error.message);
    }

    // 3. Test DELETE
    if (carId) {
        try {
            console.log(`\n3. Testing DELETE /${carId} ...`);
            const deleteRes = await fetch(`${BASE_URL}/${carId}`, {
                method: 'DELETE'
            });
            console.log('✅ DELETE Status:', deleteRes.status);
            const deleteData = await deleteRes.json();
            console.log('   Message:', deleteData.message);

            // Verify it's gone
            console.log('\n4. Verifying deletion...');
            const getResAfter = await fetch(BASE_URL);
            const getDataAfter = await getResAfter.json();
            const foundAfter = getDataAfter.find(c => c._id === carId);
            if (!foundAfter) {
                console.log('   ✅ Car successfully removed from list.');
            } else {
                console.error('   ❌ Car still exists in list after delete.');
            }

        } catch (error) {
            console.error('❌ DELETE Failed:', error.message);
        }
    } else {
        console.log('\nSkipping DELETE test because creation failed.');
    }

    console.log('\n--- Tests Completed ---');
}

testCarRentalAPI();
