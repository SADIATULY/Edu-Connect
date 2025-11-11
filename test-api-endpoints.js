// API Connectivity Test for EduConnect
// Run this to verify all backend endpoints are accessible

const axios = require('axios');

const API_BASE = 'http://localhost:5001/api';

const endpoints = [
    { name: 'Root API', url: `${API_BASE}` },
    { name: 'Auth Endpoint', url: `${API_BASE}/auth` },
    { name: 'Users Endpoint', url: `${API_BASE}/users` },
    { name: 'Admin Endpoint', url: `${API_BASE}/admin` },
    { name: 'Textbooks Endpoint', url: `${API_BASE}/textbooks` },
    { name: 'Results Endpoint', url: `${API_BASE}/results` },
    { name: 'Admissions Endpoint', url: `${API_BASE}/admissions` },
    { name: 'News Endpoint', url: `${API_BASE}/news` }
];

console.log('🔍 Testing EduConnect API Endpoints...\n');
console.log('═══════════════════════════════════════════════════\n');

async function testEndpoint(endpoint) {
    try {
        const response = await axios.get(endpoint.url, {
            timeout: 5000,
            validateStatus: () => true // Accept any status code
        });

        const status = response.status;
        const statusIcon = status < 400 ? '✅' : status < 500 ? '⚠️' : '❌';

        console.log(`${statusIcon} ${endpoint.name.padEnd(25)} | Status: ${status}`);
        return status < 500;
    } catch (error) {
        console.log(`❌ ${endpoint.name.padEnd(25)} | Error: ${error.message}`);
        return false;
    }
}

async function runTests() {
    let passed = 0;
    let failed = 0;

    for (const endpoint of endpoints) {
        const result = await testEndpoint(endpoint);
        if (result) passed++;
        else failed++;
        await new Promise(resolve => setTimeout(resolve, 200)); // Small delay between requests
    }

    console.log('\n═══════════════════════════════════════════════════');
    console.log(`\n📊 Test Results:`);
    console.log(`   ✅ Passed: ${passed}`);
    console.log(`   ❌ Failed: ${failed}`);
    console.log(`   📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);

    if (failed === 0) {
        console.log('\n🎉 All API endpoints are accessible!');
    } else {
        console.log('\n⚠️  Some endpoints are not accessible.');
        console.log('   This might be normal if authentication is required.');
    }

    console.log('\n═══════════════════════════════════════════════════\n');
}

// Check if backend is running first
axios.get('http://localhost:5001/api', { timeout: 3000 })
    .then(() => {
        console.log('✅ Backend server is running on http://localhost:5001\n');
        runTests();
    })
    .catch((error) => {
        console.log('❌ Cannot connect to backend server!');
        console.log('   Make sure the backend is running: npm run start:backend');
        console.log(`   Error: ${error.message}\n`);
    });
