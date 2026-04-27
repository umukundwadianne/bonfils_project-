const axios = require('axios');

async function test() {
    try {
        const res = await axios.post('http://localhost:5000/api/users/register', {
            username: 'testuser' + Date.now(),
            password: 'password123'
        });
        console.log('Success:', res.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

test();
