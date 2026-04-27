const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`, req.body);
    next();
});

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/spare-parts', require('./routes/sparePartRoutes'));
app.use('/api/stockin', require('./routes/stockinRoutes'));
app.use('/api/stockout', require('./routes/stockoutRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// Error Handler
app.use((err, req, res, next) => {
    console.error('SERVER ERROR:', err.stack);
    res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Root endpoint
app.get('/', (req, res) => {
    res.send('SIMS API is running...');
});

// Catch-all 404 for debugging
app.use((req, res) => {
    console.log(`❌ 404 UNKNOWN ROUTE: ${req.method} ${req.originalUrl}`);
    res.status(404).json({ message: `Route ${req.originalUrl} not found on this server` });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
