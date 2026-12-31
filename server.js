const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello! Welcome to Node.js CI/CD Demo.');
});
app.get('/api/users', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Users fetched successfully',
        users: [
            {
                id: 1,
                name: 'Sangam',
                role: 'Developer'
            }
        ]
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});