const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const db = require('./db');
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use((req, res, next) =>{
    console.log(`📩 [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    console.log('GET / request received');
    res.json({ message: "Backend Snack App is running"});
});

// Test endpoint tanpa database
app.get('/test', (req, res) => {
    console.log('GET /test request received');
    res.json({ message: "Test endpoint works", timestamp: new Date() });
});

const uploadRoutes = require('./routes/uploadRoutes');
app.use('/api/upload', uploadRoutes);

// Route
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});