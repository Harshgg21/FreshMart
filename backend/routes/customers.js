const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/customers -> all customers
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM CUSTOMER');
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// GET /api/customers/:id -> single customer with their orders
router.get('/:id', async (req, res) => {
    try {
        const [customer] = await pool.query('SELECT * FROM CUSTOMER WHERE Customer_ID = ?', [req.params.id]);
        if (customer.length === 0) return res.status(404).json({ success: false, data: 'Customer not found' });
        
        const [orders] = await pool.query('SELECT * FROM ORDERS WHERE Customer_ID = ?', [req.params.id]);
        
        res.status(200).json({ 
            success: true, 
            data: { ...customer[0], orders } 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// POST /api/customers -> add customer
router.post('/', async (req, res) => {
    try {
        const { Customer_Name, Email, Phone, Address, Registration_Date, Loyalty_Points } = req.body;
        const finalEmail = (Email && Email.trim() !== '') ? Email.trim() : null;
        const query = `
            INSERT INTO CUSTOMER (Customer_Name, Email, Phone, Address, Registration_Date, Loyalty_Points)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await pool.query(query, [Customer_Name, finalEmail, Phone, Address, Registration_Date, Loyalty_Points || 0]);
        res.status(201).json({ success: true, data: { message: 'Customer added successfully', Customer_ID: result.insertId } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// PUT /api/customers/:id -> update customer
router.put('/:id', async (req, res) => {
    try {
        const { Customer_Name, Email, Phone, Address, Loyalty_Points } = req.body;
        const query = `
            UPDATE CUSTOMER 
            SET Customer_Name = ?, Email = ?, Phone = ?, Address = ?, Loyalty_Points = ?
            WHERE Customer_ID = ?
        `;
        const [result] = await pool.query(query, [Customer_Name, Email, Phone, Address, Loyalty_Points, req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Customer not found' });
        res.status(200).json({ success: true, data: 'Customer updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// DELETE /api/customers/:id -> delete customer
router.delete('/:id', async (req, res) => {
    try {
        const query = `DELETE FROM CUSTOMER WHERE Customer_ID = ?`;
        const [result] = await pool.query(query, [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Customer not found' });
        res.status(200).json({ success: true, data: 'Customer deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

module.exports = router;
