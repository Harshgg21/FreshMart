const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/inventory/low-stock -> products where stock < 50
// NOTE: Defined before /:id to prevent "low-stock" from being parsed as an id parameter
router.get('/low-stock', async (req, res) => {
    try {
        const query = `
            SELECT p.Product_ID, p.Product_Name, p.Stock, s.Supplier_Name
            FROM PRODUCT p
            LEFT JOIN SUPPLIER s ON p.Supplier_ID = s.Supplier_ID
            WHERE p.Stock < 50
        `;
        const [rows] = await pool.query(query);
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// GET /api/inventory -> all products with stock levels
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT Product_ID, Product_Name, Stock, Price
            FROM PRODUCT
        `;
        const [rows] = await pool.query(query);
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// PUT /api/inventory/:id/stock -> update stock quantity for a product
router.put('/:id/stock', async (req, res) => {
    try {
        const { Stock } = req.body;
        const query = `UPDATE PRODUCT SET Stock = ? WHERE Product_ID = ?`;
        const [result] = await pool.query(query, [Stock, req.params.id]);
        
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Product not found' });
        res.status(200).json({ success: true, data: 'Stock updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

module.exports = router;
