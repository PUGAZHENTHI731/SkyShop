const express = require('express');
const cors = require('cors');
const path = require('path');

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));

// Import database connection
const db = require('./config/db');

// Import routes
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');
const cartRouter = require('./routes/cart');
const adsRouter = require('./routes/ads');
const statsRouter = require('./routes/stats');
const supportRouter = require('./routes/support');

// API Routes - Order matters! Specific routes before parameterized routes
app.use('/stats', statsRouter);            // Stats routes (/stats) - MUST come before products router
app.use('/ads', adsRouter);                // Ads routes (/ads, /ads/:id) - MUST come before products router
app.use('/cart', cartRouter);              // Cart routes (/cart/:userId, /cart/add, etc.)
app.use('/comment', supportRouter);        // Support routes (/comment/:id)
app.use('/', authRouter);                  // Auth routes (/signup, /login, /profile/edit/:id)
app.use('/', productsRouter);              // Product routes (/, /:id, /add-product, /update-product/:id, /delete-product/:id) - MUST be last

// Health check endpoint
app.get('/health', (req, res) => {
     res.json({ status: 'OK', message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
     res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
     console.error('Error:', err);
     res.status(500).json({
          message: 'Internal server error',
          error: process.env.NODE_ENV === 'development' ? err.message : undefined
     });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
     console.log(`\n✓ Server running on http://localhost:${PORT}`);
     console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;
