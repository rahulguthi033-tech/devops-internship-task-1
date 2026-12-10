const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Home route
app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to DevOps Internship Task 1!</h1>
        <h1>Welcome to My Automated DevOps CI/CD Project!</h1>
        <h2>Node.js CI/CD Demo</h2>
        <p>Status: Running Successfully</p>
        <p>Technology: Node.js + Express</p>
    `);
});

// Health check route
app.get('/health', (req, res) => {
    res.json({
        status: 'UP',
        application: 'Node.js CI/CD Demo'
    });
});

// Export app for testing
module.exports = app;

// Start server
if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Application running on port ${PORT}`);
    });
}
