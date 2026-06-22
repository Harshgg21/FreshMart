const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Routes
const productsRoutes = require('./routes/products');
const customersRoutes = require('./routes/customers');
const suppliersRoutes = require('./routes/suppliers');
const ordersRoutes = require('./routes/orders');
const inventoryRoutes = require('./routes/inventory');

// Mount Routes
app.use('/api/products', productsRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/suppliers', suppliersRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/inventory', inventoryRoutes);

// Base route
app.get('/', (req, res) => {
    res.json({ success: true, message: 'Welcome to FreshMart API' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`FreshMart server running on port ${PORT}`);
});
