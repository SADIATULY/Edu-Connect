// Connection Test Script for EduConnect
const http = require('http');
const https = require('https');

const tests = [
    {
        name: 'Backend Server',
        url: 'http://localhost:5001/api',
        method: 'GET'
    },
    {
        name: 'Frontend Server',
        url: 'http://localhost:3000',
        method: 'GET'
    },
    {
        name: 'Admin Panel',
        url: 'http://localhost:3001',
        method: 'GET'
    },
    {
        name: 'Auth Routes',
        url: 'http://localhost:5001/api/auth',
        method: 'GET'
    },
    {
        name: 'MongoDB Atlas Connection',
        url: 'http://localhost:5001/api/users',
        method: 'GET'
    }
];

console.log('🔍 Testing EduConnect Connections...\n');

tests.forEach((test, index) => {
    setTimeout(() => {
        const url = new URL(test.url);
        const options = {
            hostname: url.hostname,
            port: url.port,
            path: url.pathname,
            method: test.method,
            timeout: 5000
        };

        const protocol = url.protocol === 'https:' ? https : http;

        const req = protocol.request(options, (res) => {
            console.log(`✅ ${test.name}: Connected (Status: ${res.statusCode})`);
        });

        req.on('error', (error) => {
            console.log(`❌ ${test.name}: Failed - ${error.message}`);
        });

        req.on('timeout', () => {
            console.log(`⏱️  ${test.name}: Timeout`);
            req.destroy();
        });

        req.end();
    }, index * 500);
});

setTimeout(() => {
    console.log('\n✨ Connection test completed!\n');
}, tests.length * 500 + 1000);
