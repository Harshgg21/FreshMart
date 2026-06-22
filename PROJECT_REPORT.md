# FreshMart — Grocery Management System
## DBMS Capstone Project Report

1. ## Abstract
   The FreshMart Grocery Management System is a comprehensive web-based application designed to streamline and automate the daily operations of a modern grocery store. Developed as a Database Management System (DBMS) capstone project, the system effectively handles inventory management, supplier coordination, customer relationship management, and point-of-sale transactions. By migrating from manual record-keeping to a centralized, relational database architecture, FreshMart enhances data integrity, operational efficiency, and real-time decision-making. The project demonstrates the practical application of database normalization, advanced SQL queries, and full-stack web development integrating a Node.js REST API with a MySQL backend.

2. ## Introduction
   ### Problem Statement
   Traditional grocery stores often rely on disparate systems or manual ledger books to manage their inventory, sales, and supply chains. This manual approach leads to data inconsistencies, frequent stockouts, delayed checkout times, and difficulty in tracking customer loyalty and financial performance. There is a critical need for an integrated system that can maintain accurate, centralized records with real-time updates.

   ### Project Objectives
   - To design and implement a normalized relational database capable of handling complex retail operations.
   - To develop a secure and efficient RESTful backend API using Node.js and Express.js.
   - To create an interactive, responsive frontend for monitoring dashboards, managing stock, and processing billing.
   - To implement advanced SQL features such as Views, Triggers, Indexes, and Transactions to ensure data consistency and optimized querying.

   ### Scope of the System
   The system covers the core operations of a grocery business, including categorizing products, tracking stock levels, managing supplier information, recording customer profiles and loyalty points, processing orders and payments, and facilitating deliveries. It is designed primarily for store administrators and point-of-sale operators.

3. ## System Overview
   FreshMart acts as a centralized operational hub for grocery stores. It replaces disjointed spreadsheets with a robust, interconnected application.
   
   **Types of Users**
   - **Admin/Manager:** Has complete access to the system. Can manage suppliers, view total revenue, track low-stock alerts, and manage the product catalog.
   - **Staff/Cashier:** Uses the interactive billing POS (Point of Sale) system to process customer orders, register new customers, and update order statuses.
   
   **Key Modules**
   - **Products:** CRUD operations for grocery items mapped to categories and suppliers.
   - **Customers:** Management of shopper profiles, visit tracking, and loyalty point accrual.
   - **Orders:** Transaction records logging the purchase of items, calculating totals, and assigning statuses.
   - **Inventory:** Real-time stock monitoring, deduction upon sale, and low-stock threshold alerts.
   - **Billing:** An interactive POS interface calculating cart subtotals, applying taxes, and generating invoice receipts.
   - **Suppliers:** Vendor management linking specific suppliers to the products they distribute.

4. ## Technology Stack
   - **Frontend:** HTML5, Vanilla CSS3, JavaScript (ES6+ with Fetch API)
   - **Backend:** Node.js, Express.js (RESTful architecture)
   - **Database:** MySQL (Relational Database Management System)
   - **Tools:** MySQL Workbench (for schema design and query testing), Visual Studio Code, Postman (API testing).

5. ## Database Design
   ### 5.1 Entities and Attributes
   - **CATEGORY:** Category_ID (INT), Category_Name (VARCHAR), Description (VARCHAR)
   - **SUPPLIER:** Supplier_ID (INT), Supplier_Name (VARCHAR), Contact_No (VARCHAR), Address (VARCHAR), GST_Number (VARCHAR)
   - **PRODUCT:** Product_ID (INT), Product_Name (VARCHAR), Category_ID (INT), Supplier_ID (INT), Price (DECIMAL), Stock (INT)
   - **CUSTOMER:** Customer_ID (INT), Customer_Name (VARCHAR), Phone (VARCHAR), Email (VARCHAR), Address (VARCHAR), Registration_Date (DATE), Loyalty_Points (INT), Loyalty_Tier (VARCHAR)
   - **DELIVERY_AGENT:** Agent_ID (INT), Agent_Name (VARCHAR), Phone (VARCHAR), Vehicle_Number (VARCHAR)
   - **ORDERS:** Order_ID (INT), Customer_ID (INT), Agent_ID (INT), Order_Date (DATE), Total_Amount (DECIMAL), Status (VARCHAR), Discount (DECIMAL)
   - **PAYMENT:** Payment_ID (INT), Order_ID (INT), Payment_Date (DATE), Amount (DECIMAL), Payment_Mode (VARCHAR), Payment_Status (VARCHAR)
   - **ORDER_ITEM:** Order_ID (INT), Product_ID (INT), Quantity (INT), Price (DECIMAL)
   - **ORDER_AUDIT:** Audit_ID (INT), Order_ID (INT), Old_Status (VARCHAR), New_Status (VARCHAR), Changed_At (TIMESTAMP)

   ### 5.2 ER Diagram Description
   - A **CATEGORY** contains multiple **PRODUCT**s (1:N relationship).
   - A **SUPPLIER** supplies multiple **PRODUCT**s (1:N relationship).
   - A **CUSTOMER** places multiple **ORDERS** (1:N relationship).
   - A **DELIVERY_AGENT** delivers multiple **ORDERS** (1:N relationship).
   - An **ORDER** consists of multiple **ORDER_ITEM**s (1:N relationship).
   - A **PRODUCT** can appear in multiple **ORDER_ITEM**s (1:N relationship).
   - An **ORDER** is resolved by a single **PAYMENT** (1:1 relationship, or 1:N if partial payments are allowed; primarily implemented as 1:1 in scope).

   ### 5.3 Relational Schema
   - CATEGORY (**Category_ID**, Category_Name, Description)
   - SUPPLIER (**Supplier_ID**, Supplier_Name, Contact_No, Address, GST_Number)
   - PRODUCT (**Product_ID**, Product_Name, *Category_ID*, *Supplier_ID*, Price, Stock)
   - CUSTOMER (**Customer_ID**, Customer_Name, Phone, Email, Address, Registration_Date, Loyalty_Points, Loyalty_Tier)
   - DELIVERY_AGENT (**Agent_ID**, Agent_Name, Phone, Vehicle_Number)
   - ORDERS (**Order_ID**, *Customer_ID*, *Agent_ID*, Order_Date, Total_Amount, Status, Discount)
   - PAYMENT (**Payment_ID**, *Order_ID*, Payment_Date, Amount, Payment_Mode, Payment_Status)
   - ORDER_ITEM (**Order_ID**, **Product_ID**, Quantity, Price)
   - ORDER_AUDIT (**Audit_ID**, *Order_ID*, Old_Status, New_Status, Changed_At)

6. ## Normalization
   ### 6.1 First Normal Form (1NF)
   All tables adhere to 1NF by ensuring that every attribute contains only atomic (indivisible) values. There are no repeating groups or arrays within any row. Each record is uniquely identified by a Primary Key (e.g., `Product_ID` in `PRODUCT`).

   ### 6.2 Second Normal Form (2NF)  
   The schema satisfies 2NF because it is already in 1NF, and all non-key attributes are fully functionally dependent on the entire primary key. For example, in the `ORDER_ITEM` table, `Quantity` and `Price` depend entirely on the composite primary key `(Order_ID, Product_ID)`, rather than just a part of the composite key.

   ### 6.3 Third Normal Form (3NF)
   The design meets 3NF criteria by eliminating transitive dependencies. No non-primary-key attribute is dependent on another non-primary-key attribute. For instance, rather than storing `Supplier_Name` inside the `PRODUCT` table, we store the `Supplier_ID` as a foreign key, pointing to the `SUPPLIER` table where supplier details are kept. This prevents data anomaly upon updates.

   ### 6.4 Denormalization
   To improve read performance and simplify the billing logic, `Total_Amount` and `Discount` are stored explicitly in the `ORDERS` table, rather than strictly computing them dynamically from `ORDER_ITEM` during every read.

7. ## Data Dictionary

   | Table Name | Column | Data Type | Constraints | Description |
   |------------|--------|-----------|-------------|-------------|
   | **PRODUCT** | Product_ID | INT | PRIMARY KEY | Unique identifier for the product |
   | | Product_Name | VARCHAR(100) | NOT NULL | Name of the grocery item |
   | | Category_ID | INT | FOREIGN KEY | Links to CATEGORY table |
   | | Supplier_ID | INT | FOREIGN KEY | Links to SUPPLIER table |
   | | Price | DECIMAL(10,2) | NOT NULL | Selling price of the item |
   | | Stock | INT | DEFAULT 0 | Current inventory quantity |
   | **ORDERS** | Order_ID | INT | PRIMARY KEY | Unique identifier for the order |
   | | Customer_ID | INT | FOREIGN KEY | Links to CUSTOMER table |
   | | Order_Date | DATE | NOT NULL | Date order was placed |
   | | Total_Amount | DECIMAL(10,2) | NOT NULL | Computed total cost |
   | | Status | VARCHAR(20) | DEFAULT 'Pending' | Order fulfillment state |
   *(Note: The above dictionary structure applies similarly across all 9 tables mapped in the schema, including the new ORDER_AUDIT table managed by an AFTER UPDATE trigger.)*

8. ## SQL Implementation
   ### 8.1 DDL Summary
   The Data Definition Language implementation established the 9 base tables with strict integrity constraints (`NOT NULL`, `DEFAULT`, `FOREIGN KEY` constraints including `ON DELETE SET NULL` for robust customer deletion). Additionally, views such as `vw_LowStockProducts` and `vw_OrderSummary` were created to abstract complex joins for the application layer. Indexes were applied to frequently searched columns like `PRODUCT(Product_Name)` and `CUSTOMER(Email)` to improve query performance.

   ### 8.2 DML Summary
   Data Manipulation Language was heavily utilized to populate the database with over 100 realistic records. The backend application uses parameterized `INSERT`, `UPDATE`, and `DELETE` queries dynamically to manage inventory levels, register new customers, and log sales transactions.

   ### 8.3 Advanced Queries Summary
   - **JOINs:** Complex `INNER JOIN` and `LEFT JOIN` queries are used in the `/api/products` and `/api/orders` routes to aggregate human-readable names (like Supplier Name and Category Name) instead of returning raw IDs.
   - **Aggregate Queries:** `SUM()`, `COUNT()`, and `GROUP BY` clauses are used on the dashboard to calculate total store revenue, total active customers, and count products supplied per vendor.
   - **Transactions:** `BEGIN`, `COMMIT`, and `ROLLBACK` are used during checkout to ensure that deducting product stock, creating an order, logging order items, and creating a payment record all succeed together, preventing partial/corrupt states.

9. ## API Documentation

   | Method | Endpoint | Description |
   |--------|----------|-------------|
   | GET | `/api/products` | Retrieves all products with joined category/supplier names |
   | POST | `/api/products` | Creates a new product entry |
   | PUT | `/api/products/:id` | Updates specific product details |
   | DELETE | `/api/products/:id` | Removes a product from the database |
   | GET | `/api/customers` | Fetches all customers with their order histories |
   | POST | `/api/orders` | Submits a new order, items, payment via SQL Transaction |
   | PUT | `/api/orders/:id/status` | Updates fulfillment status (e.g., Pending to Delivered) |
   | GET | `/api/inventory/low-stock` | Retrieves products where stock is below the threshold |
   | PUT | `/api/inventory/:id/stock` | Directly adjusts the inventory count for a specific item |
   | GET | `/api/suppliers` | Retrieves suppliers and counts the products they supply |

10. ## Frontend Overview
    The user interface is a responsive Single Page Application (SPA) style dashboard built with Vanilla HTML/JS/CSS.
    - **Dashboard:** A central hub displaying aggregate analytics (total revenue, stock counts) and recent transactions.
    - **Billing POS:** An interactive grid where cashiers can click products to add to a cart, calculate taxes, apply discounts, and generate a printable receipt. Submitting the cart triggers the backend transaction.
    - **Inventory:** A dedicated view for stock monitoring allowing quick +/- adjustments and highlighting items requiring reorder.
    - **Management Pages:** Dedicated CRUD views (Products, Customers, Suppliers, Orders) presenting data in clean data tables with Edit and Delete modals.
    - **Advanced Checkout (Auto-Creation):** The Billing POS automatically looks up customers by Email and dynamically registers walk-in customers if their email is not found during the transaction.
    - **Dynamic Data Visualization:** The Dashboard utilizes real-time javascript aggregation mapping the `ORDERS` array by month to render the Monthly Sales Projections chart.

11. ## Challenges and Solutions
    - **Challenge 1: Transaction Integrity during Checkout**
      *Issue:* A network failure during checkout could result in stock being deducted without the order being saved.
      *Solution:* Implemented MySQL Transactions (`connection.beginTransaction()`) in the Express backend so that the `ORDERS`, `ORDER_ITEM`, and `PAYMENT` inserts, along with atomic `PRODUCT` stock deduction updates, are rolled back entirely if any single step fails or if stock is insufficient.
    - **Challenge 2: Async/Await Race Conditions**
      *Issue:* The dashboard required data from 4 different API endpoints before rendering, causing UI flickering.
      *Solution:* Utilized `Promise.all()` to fetch Products, Low-Stock data, Orders, and Suppliers concurrently, only updating the DOM once all data was successfully retrieved.
    - **Challenge 3: Complex Schema Joins for the UI**
      *Issue:* The frontend requires human-readable names, but the database stores IDs (e.g., `Supplier_ID`).
      *Solution:* Created specialized `CREATE VIEW` statements and robust `JOIN` queries in the API layer, allowing the frontend to remain simple while the database handles the relational heavy lifting.

12. ## Conclusion
    The FreshMart Grocery Management System successfully fulfills its core objectives by providing a highly structured, scalable, and user-friendly platform for retail administration. By strictly adhering to normalization rules (1NF-3NF) and utilizing advanced DBMS concepts like transactions and indexing, the application guarantees data integrity and high performance. The modular separation of a Node.js REST API and a Vanilla JS frontend ensures that the system is easily maintainable and can be scaled or extended with new features (such as predictive reordering) in the future.

13. ## References
    - MySQL 8.0 Reference Manual: https://dev.mysql.com/doc/refman/8.0/en/
    - Express.js Documentation: https://expressjs.com/
    - Node.js Official Documentation: https://nodejs.org/docs/
    - MDN Web Docs (Fetch API & Promises): https://developer.mozilla.org/