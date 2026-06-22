const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/products -> all products with category and supplier name (JOIN)
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT p.Product_ID, p.Product_Name, p.Price, p.Stock, 
                   c.Category_Name, s.Supplier_Name
            FROM PRODUCT p
            LEFT JOIN CATEGORY c ON p.Category_ID = c.Category_ID
            LEFT JOIN SUPPLIER s ON p.Supplier_ID = s.Supplier_ID
        `;
        const [rows] = await pool.query(query);
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// GET /api/products/:id -> single product
router.get('/:id', async (req, res) => {
    try {
        const query = `
            SELECT p.*, c.Category_Name, s.Supplier_Name
            FROM PRODUCT p
            LEFT JOIN CATEGORY c ON p.Category_ID = c.Category_ID
            LEFT JOIN SUPPLIER s ON p.Supplier_ID = s.Supplier_ID
            WHERE p.Product_ID = ?
        `;
        const [rows] = await pool.query(query, [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ success: false, data: 'Product not found' });
        res.status(200).json({ success: true, data: rows[0] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// POST /api/products -> insert new product
router.post('/', async (req, res) => {
    try {
        const { Product_ID, Product_Name, Price, Stock, Category_ID, Supplier_ID } = req.body;
        const query = `
            INSERT INTO PRODUCT (Product_ID, Product_Name, Price, Stock, Category_ID, Supplier_ID)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        await pool.query(query, [Product_ID, Product_Name, Price, Stock, Category_ID, Supplier_ID]);
        res.status(201).json({ success: true, data: 'Product created successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// PUT /api/products/:id -> update product
router.put('/:id', async (req, res) => {
    try {
        const { Product_Name, Price, Stock, Category_ID, Supplier_ID } = req.body;
        const query = `
            UPDATE PRODUCT 
            SET Product_Name = ?, Price = ?, Stock = ?, Category_ID = ?, Supplier_ID = ?
            WHERE Product_ID = ?
        `;
        const [result] = await pool.query(query, [Product_Name, Price, Stock, Category_ID, Supplier_ID, req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Product not found' });
        res.status(200).json({ success: true, data: 'Product updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// DELETE /api/products/:id -> delete product
router.delete('/:id', async (req, res) => {
    try {
        const query = `DELETE FROM PRODUCT WHERE Product_ID = ?`;
        const [result] = await pool.query(query, [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Product not found' });
        res.status(200).json({ success: true, data: 'Product deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

module.exports = router;
