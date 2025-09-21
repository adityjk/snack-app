const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5001;

// Basic middleware
app.use(cors());
app.use(express.json());

// Simple routes
app.get('/', (req, res) => {
    console.log('GET / received');
    res.json({ message: "Test server working" });
});

app.get('/api/products', (req, res) => {
    console.log('GET /api/products received');
    res.json([
        { id: 1, name: "Test Product", price: 1000 }
    ]);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Test server running on http://localhost:${PORT}`);
});