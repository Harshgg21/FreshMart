const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/orders -> all orders with customer name and agent name
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT o.*, c.Customer_Name, da.Agent_Name
            FROM ORDERS o
            LEFT JOIN CUSTOMER c ON o.Customer_ID = c.Customer_ID
            LEFT JOIN DELIVERY_AGENT da ON o.Agent_ID = da.Agent_ID
        `;
        const [rows] = await pool.query(query);
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// GET /api/orders/:id -> single order with all order items and product names
router.get('/:id', async (req, res) => {
    try {
        const [order] = await pool.query('SELECT * FROM ORDERS WHERE Order_ID = ?', [req.params.id]);
        if (order.length === 0) return res.status(404).json({ success: false, data: 'Order not found' });
        
        const query = `
            SELECT oi.*, p.Product_Name
            FROM ORDER_ITEM oi
            JOIN PRODUCT p ON oi.Product_ID = p.Product_ID
            WHERE oi.Order_ID = ?
        `;
        const [items] = await pool.query(query, [req.params.id]);
        
        res.status(200).json({ 
            success: true, 
            data: { ...order[0], items } 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

// POST /api/orders -> create new order + insert order items + insert payment + deduct stock
router.post('/', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        
        const { Order_Date, Total_Amount, Status, Discount, Customer_ID, Agent_ID, Payment, Items } = req.body;
        
        // 1. Insert Order
        const orderQuery = `
            INSERT INTO ORDERS (Order_Date, Total_Amount, Status, Discount, Customer_ID, Agent_ID)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [orderResult] = await connection.query(orderQuery, [Order_Date, Total_Amount, Status, Discount || 0, Customer_ID, Agent_ID]);
        const newOrderId = orderResult.insertId;
        
        // 2. Insert Order Items & Deduct Stock
        if (Items && Items.length > 0) {
            const itemQuery = `
                INSERT INTO ORDER_ITEM (Order_ID, Product_ID, Quantity, Price)
                VALUES ?
            `;
            const itemValues = Items.map(item => [newOrderId, item.Product_ID, item.Quantity, item.Price]);
            await connection.query(itemQuery, [itemValues]);
            
            // Deduct Stock atomically
            for (const item of Items) {
                const stockQuery = `UPDATE PRODUCT SET Stock = Stock - ? WHERE Product_ID = ? AND Stock >= ?`;
                const [stockResult] = await connection.query(stockQuery, [item.Quantity, item.Product_ID, item.Quantity]);
                if (stockResult.affectedRows === 0) {
                    throw new Error(`Insufficient stock for Product ID ${item.Product_ID}`);
                }
            }
        }
        
        // 3. Insert Payment
        if (Payment) {
            const paymentQuery = `
                INSERT INTO PAYMENT (Amount, Payment_Mode, Payment_Status, Payment_Date, Order_ID)
                VALUES (?, ?, ?, ?, ?)
            `;
            await connection.query(paymentQuery, [Payment.Amount, Payment.Payment_Mode, Payment.Payment_Status, Payment.Payment_Date, newOrderId]);
        }
        
        await connection.commit();
        res.status(201).json({ success: true, data: { message: 'Order created successfully', Order_ID: newOrderId } });
    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ success: false, data: error.message || 'Server Error' });
    } finally {
        connection.release();
    }
});

// PUT /api/orders/:id/status -> update order status only
router.put('/:id/status', async (req, res) => {
    try {
        const { Status } = req.body;
        const query = `UPDATE ORDERS SET Status = ? WHERE Order_ID = ?`;
        const [result] = await pool.query(query, [Status, req.params.id]);
        
        if (result.affectedRows === 0) return res.status(404).json({ success: false, data: 'Order not found' });
        res.status(200).json({ success: true, data: 'Order status updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, data: 'Server Error' });
    }
});

module.exports = router;
