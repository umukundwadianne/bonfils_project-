const http = require('http');

const test = () => {
    console.log('Testing connection to http://localhost:5000/api/users/login...');
    
    const req = http.request({
        hostname: 'localhost',
        port: 5001,
        path: '/api/users/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    }, (res) => {
        console.log(`STATUS: ${res.statusCode}`);
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
            console.log(`BODY: ${chunk}`);
        });
    });

    req.on('error', (e) => {
        console.error(`PROBLEM WITH REQUEST: ${e.message}`);
    });

    // Write data to request body
    req.write(JSON.stringify({ username: 'test', password: 'testpassword' }));
    req.end();
};

test();
