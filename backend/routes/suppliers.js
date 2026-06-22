const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/suppliers -> all suppliers with product count
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT s.*, COUNT(p.Product_ID) as Product_Count
            FROM SUPPLIER s
            LEFT JOIN PRODUCT p ON s.Supplier_ID = p.Supplier_ID
            GROUP BY s.Supplier_ID
        `;
        const [rows] = await pool.query(query);
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// POST /api/suppliers -> add supplier
router.post('/', async (req, res) => {
    try {
        const { Supplier_ID, Supplier_Name, Contact_No, Address, GST_Number } = req.body;
        const query = `
            INSERT INTO SUPPLIER (Supplier_ID, Supplier_Name, Contact_No, Address, GST_Number)
            VALUES (?, ?, ?, ?, ?)
        `;
        await pool.query(query, [Supplier_ID, Supplier_Name, Contact_No, Address, GST_Number]);
        res.status(201).json({ success: true, data: 'Supplier added successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// PUT /api/suppliers/:id -> update supplier
router.put('/:id', async (req, res) => {
    try {
        const { Supplier_Name, Contact_No, Address, GST_Number } = req.body;
        const query = `
            UPDATE SUPPLIER 
            SET Supplier_Name = ?, Contact_No = ?, Address = ?, GST_Number = ?
            WHERE Supplier_ID = ?
        `;
        const [result] = await pool.query(query, [Supplier_Name, Contact_No, Address, GST_Number, req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Supplier not found' });
        res.status(200).json({ success: true, data: 'Supplier updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// DELETE /api/suppliers/:id -> delete supplier
router.delete('/:id', async (req, res) => {
    try {
        const query = `DELETE FROM SUPPLIER WHERE Supplier_ID = ?`;
        const [result] = await pool.query(query, [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Supplier not found' });
        res.status(200).json({ success: true, data: 'Supplier deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

module.exports = router;
