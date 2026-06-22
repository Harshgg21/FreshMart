-- ============================================
-- SECTION 1: DATABASE SETUP
-- ============================================
DROP DATABASE IF EXISTS FreshMart;
CREATE DATABASE FreshMart;
USE FreshMart;

-- ============================================
-- SECTION 2: CREATE TABLES
-- ============================================
CREATE TABLE CATEGORY (
    Category_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Category_Name VARCHAR(100) NOT NULL,
    Description   VARCHAR(255)
);

CREATE TABLE SUPPLIER (
    Supplier_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Supplier_Name VARCHAR(100) NOT NULL,
    Contact_No    VARCHAR(15),
    Address       VARCHAR(255),
    GST_Number    VARCHAR(20)
);

CREATE TABLE PRODUCT (
    Product_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Product_Name VARCHAR(100)   NOT NULL,
    Price        DECIMAL(10,2),
    Stock        INT            DEFAULT 0,
    Category_ID  INT,
    Supplier_ID  INT,
    FOREIGN KEY (Category_ID) REFERENCES CATEGORY(Category_ID),
    FOREIGN KEY (Supplier_ID) REFERENCES SUPPLIER(Supplier_ID)
);

CREATE TABLE CUSTOMER (
    Customer_ID       INT AUTO_INCREMENT PRIMARY KEY,
    Customer_Name     VARCHAR(100) NOT NULL,
    Email             VARCHAR(100) UNIQUE,
    Phone             VARCHAR(15),
    Address           VARCHAR(255),
    Registration_Date DATE,
    Loyalty_Points    INT          DEFAULT 0
);

CREATE TABLE DELIVERY_AGENT (
    Agent_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Agent_Name VARCHAR(100) NOT NULL,
    Phone      VARCHAR(15),
    Vehicle_No VARCHAR(20)
);

CREATE TABLE ORDERS (
    Order_ID     INT AUTO_INCREMENT PRIMARY KEY,
    Order_Date   DATE,
    Total_Amount DECIMAL(10,2),
    Status       VARCHAR(30),
    Discount     DECIMAL(5,2)   DEFAULT 0.00,
    Customer_ID  INT,
    Agent_ID     INT,
    FOREIGN KEY (Customer_ID) REFERENCES CUSTOMER(Customer_ID) ON DELETE SET NULL,
    FOREIGN KEY (Agent_ID)    REFERENCES DELIVERY_AGENT(Agent_ID)
);

CREATE TABLE PAYMENT (
    Payment_ID     INT AUTO_INCREMENT PRIMARY KEY,
    Amount         DECIMAL(10,2),
    Payment_Mode   VARCHAR(30),
    Payment_Status VARCHAR(30),
    Payment_Date   DATE,
    Order_ID       INT UNIQUE,
    FOREIGN KEY (Order_ID) REFERENCES ORDERS(Order_ID)
);

CREATE TABLE ORDER_ITEM (
    Order_ID   INT,
    Product_ID INT,
    Quantity   INT,
    Price      DECIMAL(10,2),
    PRIMARY KEY (Order_ID, Product_ID),
    FOREIGN KEY (Order_ID)   REFERENCES ORDERS(Order_ID),
    FOREIGN KEY (Product_ID) REFERENCES PRODUCT(Product_ID)
);

CREATE TABLE ORDER_AUDIT (
    Audit_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Order_ID   INT,
    Old_Status VARCHAR(30),
    New_Status VARCHAR(30),
    Changed_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Order_ID) REFERENCES ORDERS(Order_ID)
);

-- ============================================
-- SECTION 2.5: ALTER OPERATIONS & TRIGGERS
-- ============================================
ALTER TABLE CUSTOMER ADD COLUMN Loyalty_Tier VARCHAR(20) DEFAULT 'Standard';
ALTER TABLE PRODUCT ADD CONSTRAINT chk_stock_positive CHECK (Stock >= 0);

DELIMITER $$
CREATE TRIGGER trg_OrderStatusChange 
AFTER UPDATE ON ORDERS 
FOR EACH ROW 
BEGIN 
    IF OLD.Status != NEW.Status THEN 
        INSERT INTO ORDER_AUDIT (Order_ID, Old_Status, New_Status) 
        VALUES (OLD.Order_ID, OLD.Status, NEW.Status); 
    END IF; 
END$$
DELIMITER ;

-- ============================================
-- SECTION 3: INSERT DATA (100+ records)
-- ============================================
-- 8 categories
INSERT INTO CATEGORY (Category_ID, Category_Name, Description) VALUES
(1, 'Groceries', 'Staples like rice, wheat, dal, and spices'),
(2, 'Dairy', 'Milk, cheese, butter, paneer, and yogurt'),
(3, 'Beverages', 'Soft drinks, juices, tea, and coffee'),
(4, 'Snacks', 'Chips, biscuits, namkeen, and mixtures'),
(5, 'Bakery', 'Breads, buns, cakes, and pastries'),
(6, 'Personal Care', 'Soaps, shampoos, toothpaste, and lotions'),
(7, 'Fruits', 'Fresh seasonal and imported fruits'),
(8, 'Vegetables', 'Daily fresh green leafy and root vegetables');

-- 10 suppliers
INSERT INTO SUPPLIER (Supplier_ID, Supplier_Name, Contact_No, Address, GST_Number) VALUES
(1, 'Agro Fresh Suppliers', '9876543210', 'Navi Mumbai, Maharashtra', '27AADCA1234F1Z5'),
(2, 'Daily Dairy Farms', '9876543211', 'Anand, Gujarat', '24BBDPP5678G1Z2'),
(3, 'Beverage Distributors', '9876543212', 'Delhi, Delhi', '07CCCPQ9012H1Z3'),
(4, 'Snacks India Ltd', '9876543213', 'Indore, Madhya Pradesh', '23DDEER3456I1Z4'),
(5, 'Bakers Delight', '9876543214', 'Pune, Maharashtra', '27EEFFS7890J1Z5'),
(6, 'Pure Personal Care', '9876543215', 'Bengaluru, Karnataka', '29FFGGT1234K1Z6'),
(7, 'Farm Fresh Fruits', '9876543216', 'Nashik, Maharashtra', '27GGHHU5678L1Z7'),
(8, 'Green Veggies Co', '9876543217', 'Surat, Gujarat', '24HHVVI9012M1Z8'),
(9, 'Organic Spices Pvt', '9876543218', 'Kochi, Kerala', '32IIJJK3456N1Z9'),
(10, 'Himalayan Waters', '9876543219', 'Dehradun, Uttarakhand', '05JJKKL7890O1Z0');

-- 25 products
INSERT INTO PRODUCT (Product_ID, Product_Name, Price, Stock, Category_ID, Supplier_ID) VALUES
(1, 'Basmati Rice 5kg', 550.00, 100, 1, 1),
(2, 'Aashirvaad Atta 10kg', 400.00, 150, 1, 1),
(3, 'Toor Dal 1kg', 160.00, 80, 1, 1),
(4, 'Amul Taaza Milk 1L', 65.00, 200, 2, 2),
(5, 'Amul Butter 500g', 260.00, 50, 2, 2),
(6, 'Paneer 200g', 85.00, 40, 2, 2),
(7, 'Coca-Cola 1.5L', 95.00, 120, 3, 3),
(8, 'Real Mixed Fruit Juice 1L', 110.00, 90, 3, 3),
(9, 'Tata Tea Gold 500g', 290.00, 70, 3, 3),
(10, 'Haldirams Bhujia 400g', 105.00, 150, 4, 4),
(11, 'Lays Magic Masala 50g', 20.00, 300, 4, 4),
(12, 'Parle-G 800g', 80.00, 200, 4, 4),
(13, 'Britannia White Bread', 45.00, 60, 5, 5),
(14, 'Chocolate Cake 500g', 350.00, 20, 5, 5),
(15, 'Dove Soap 100g', 55.00, 100, 6, 6),
(16, 'Sunsilk Shampoo 340ml', 185.00, 80, 6, 6),
(17, 'Colgate MaxFresh 150g', 95.00, 120, 6, 6),
(18, 'Apples 1kg', 180.00, 50, 7, 7),
(19, 'Bananas 1 Dozen', 60.00, 100, 7, 7),
(20, 'Mangoes 1kg', 250.00, 30, 7, 7),
(21, 'Potatoes 1kg', 30.00, 200, 8, 8),
(22, 'Onions 1kg', 40.00, 180, 8, 8),
(23, 'Tomatoes 1kg', 50.00, 150, 8, 8),
(24, 'Everest Garam Masala 100g', 75.00, 100, 1, 9),
(25, 'Kinley Water 1L', 20.00, 500, 3, 10);

-- 20 customers
INSERT INTO CUSTOMER (Customer_ID, Customer_Name, Email, Phone, Address, Registration_Date, Loyalty_Points) VALUES
(1, 'Rahul Sharma', 'rahul.s@example.com', '9812345670', 'Andheri West, Mumbai', '2023-01-15', 150),
(2, 'Priya Patel', 'priya.p@example.com', '9812345671', 'Vastrapur, Ahmedabad', '2023-02-20', 200),
(3, 'Amit Singh', 'amit.s@example.com', '9812345672', 'Dwarka, Delhi', '2023-03-05', 50),
(4, 'Sneha Gupta', 'sneha.g@example.com', '9812345673', 'Koramangala, Bengaluru', '2023-04-12', 300),
(5, 'Vikram Reddy', 'vikram.r@example.com', '9812345674', 'Banjara Hills, Hyderabad', '2023-05-18', 120),
(6, 'Pooja Joshi', 'pooja.j@example.com', '9812345675', 'Kothrud, Pune', '2023-06-22', 80),
(7, 'Ramesh Kumar', 'ramesh.k@example.com', '9812345676', 'T Nagar, Chennai', '2023-07-30', 400),
(8, 'Anjali Desai', 'anjali.d@example.com', '9812345677', 'Navrangpura, Ahmedabad', '2023-08-14', 60),
(9, 'Suresh Verma', 'suresh.v@example.com', '9812345678', 'Salt Lake, Kolkata', '2023-09-09', 250),
(10, 'Kavita Menon', 'kavita.m@example.com', '9812345679', 'MG Road, Kochi', '2023-10-25', 180),
(11, 'Manish Tiwari', 'manish.t@example.com', '9812345680', 'Gomti Nagar, Lucknow', '2023-11-11', 90),
(12, 'Neha Agarwal', 'neha.a@example.com', '9812345681', 'Malviya Nagar, Jaipur', '2023-12-05', 310),
(13, 'Rajesh Nair', 'rajesh.n@example.com', '9812345682', 'Thampanoor, Trivandrum', '2024-01-18', 45),
(14, 'Swati Mishra', 'swati.m@example.com', '9812345683', 'Boring Road, Patna', '2024-02-28', 130),
(15, 'Nitin Jain', 'nitin.j@example.com', '9812345684', 'Palasia, Indore', '2024-03-15', 220),
(16, 'Riya Kapoor', 'riya.k@example.com', '9812345685', 'Sector 17, Chandigarh', '2024-04-02', 75),
(17, 'Ajay Yadav', 'ajay.y@example.com', '9812345686', 'Civil Lines, Kanpur', '2024-05-20', 160),
(18, 'Divya Iyer', 'divya.i@example.com', '9812345687', 'Mylapore, Chennai', '2024-06-10', 290),
(19, 'Sunil Bhatia', 'sunil.b@example.com', '9812345688', 'Vasant Kunj, Delhi', '2024-07-05', 110),
(20, 'Meera Reddy', 'meera.r@example.com', '9812345689', 'Madhapur, Hyderabad', '2024-08-12', 340);

-- 8 delivery agents
INSERT INTO DELIVERY_AGENT (Agent_ID, Agent_Name, Phone, Vehicle_No) VALUES
(1, 'Raju Bhai', '9988776650', 'MH-02-AB-1234'),
(2, 'Shyam Lal', '9988776651', 'GJ-01-CD-5678'),
(3, 'Baburao', '9988776652', 'DL-04-EF-9012'),
(4, 'Ghanshyam', '9988776653', 'KA-05-GH-3456'),
(5, 'Kachra Seth', '9988776654', 'TS-09-IJ-7890'),
(6, 'Munna Bhai', '9988776655', 'MH-12-KL-1234'),
(7, 'Circuit', '9988776656', 'TN-02-MN-5678'),
(8, 'Vasooli Bhai', '9988776657', 'WB-06-OP-9012');

-- 30 orders
INSERT INTO ORDERS (Order_ID, Order_Date, Total_Amount, Status, Discount, Customer_ID, Agent_ID) VALUES
(1, '2024-08-01', 950.00, 'Delivered', 0.00, 1, 1),
(2, '2024-08-02', 485.00, 'Delivered', 0.00, 2, 2),
(3, '2024-08-03', 255.00, 'Delivered', 10.00, 3, 3),
(4, '2024-08-04', 1250.00, 'Delivered', 50.00, 4, 4),
(5, '2024-08-05', 315.00, 'Delivered', 0.00, 5, 5),
(6, '2024-08-06', 740.00, 'Delivered', 20.00, 6, 6),
(7, '2024-08-07', 430.00, 'Delivered', 0.00, 7, 7),
(8, '2024-08-08', 215.00, 'Delivered', 0.00, 8, 8),
(9, '2024-08-09', 540.00, 'Delivered', 15.00, 9, 1),
(10, '2024-08-10', 890.00, 'Delivered', 30.00, 10, 2),
(11, '2024-08-11', 370.00, 'Delivered', 0.00, 11, 3),
(12, '2024-08-12', 620.00, 'Delivered', 25.00, 12, 4),
(13, '2024-08-13', 295.00, 'Delivered', 0.00, 13, 5),
(14, '2024-08-14', 1100.00, 'Delivered', 40.00, 14, 6),
(15, '2024-08-15', 850.00, 'Delivered', 0.00, 15, 7),
(16, '2024-08-16', 460.00, 'Delivered', 10.00, 16, 8),
(17, '2024-08-17', 710.00, 'Delivered', 20.00, 17, 1),
(18, '2024-08-18', 340.00, 'Delivered', 0.00, 18, 2),
(19, '2024-08-19', 930.00, 'Delivered', 35.00, 19, 3),
(20, '2024-08-20', 520.00, 'Delivered', 0.00, 20, 4),
(21, '2024-08-21', 415.00, 'Delivered', 0.00, 1, 5),
(22, '2024-08-22', 280.00, 'Delivered', 0.00, 2, 6),
(23, '2024-08-23', 650.00, 'Delivered', 15.00, 3, 7),
(24, '2024-08-24', 880.00, 'Delivered', 25.00, 4, 8),
(25, '2024-08-25', 105.00, 'Delivered', 0.00, 5, 1),
(26, '2024-08-26', 770.00, 'Pending', 0.00, 6, 2),
(27, '2024-08-27', 390.00, 'Pending', 10.00, 7, 3),
(28, '2024-08-28', 560.00, 'Pending', 0.00, 8, 4),
(29, '2024-08-29', 240.00, 'Cancelled', 0.00, 9, 5),
(30, '2024-08-30', 680.00, 'Cancelled', 20.00, 10, 6);

-- 30 payments
INSERT INTO PAYMENT (Payment_ID, Amount, Payment_Mode, Payment_Status, Payment_Date, Order_ID) VALUES
(1, 950.00, 'UPI', 'Completed', '2024-08-01', 1),
(2, 485.00, 'Card', 'Completed', '2024-08-02', 2),
(3, 245.00, 'NetBanking', 'Completed', '2024-08-03', 3),
(4, 1200.00, 'UPI', 'Completed', '2024-08-04', 4),
(5, 315.00, 'Cash', 'Completed', '2024-08-05', 5),
(6, 720.00, 'Card', 'Completed', '2024-08-06', 6),
(7, 430.00, 'UPI', 'Completed', '2024-08-07', 7),
(8, 215.00, 'NetBanking', 'Completed', '2024-08-08', 8),
(9, 525.00, 'Cash', 'Completed', '2024-08-09', 9),
(10, 860.00, 'UPI', 'Completed', '2024-08-10', 10),
(11, 370.00, 'Card', 'Completed', '2024-08-11', 11),
(12, 595.00, 'UPI', 'Completed', '2024-08-12', 12),
(13, 295.00, 'NetBanking', 'Completed', '2024-08-13', 13),
(14, 1060.00, 'Cash', 'Completed', '2024-08-14', 14),
(15, 850.00, 'UPI', 'Completed', '2024-08-15', 15),
(16, 450.00, 'Card', 'Completed', '2024-08-16', 16),
(17, 690.00, 'UPI', 'Completed', '2024-08-17', 17),
(18, 340.00, 'NetBanking', 'Completed', '2024-08-18', 18),
(19, 895.00, 'Cash', 'Completed', '2024-08-19', 19),
(20, 520.00, 'UPI', 'Completed', '2024-08-20', 20),
(21, 415.00, 'Card', 'Completed', '2024-08-21', 21),
(22, 280.00, 'UPI', 'Completed', '2024-08-22', 22),
(23, 635.00, 'NetBanking', 'Completed', '2024-08-23', 23),
(24, 855.00, 'Cash', 'Completed', '2024-08-24', 24),
(25, 105.00, 'UPI', 'Completed', '2024-08-25', 25),
(26, 770.00, 'Card', 'Pending', NULL, 26),
(27, 380.00, 'UPI', 'Pending', NULL, 27),
(28, 560.00, 'NetBanking', 'Pending', NULL, 28),
(29, 240.00, 'UPI', 'Failed', '2024-08-29', 29),
(30, 660.00, 'Card', 'Failed', '2024-08-30', 30);

-- 60 order_items (2 items per order)
INSERT INTO ORDER_ITEM (Order_ID, Product_ID, Quantity, Price) VALUES
(1, 1, 1, 550.00), (1, 2, 1, 400.00),
(2, 4, 3, 65.00), (2, 9, 1, 290.00),
(3, 11, 4, 20.00), (3, 16, 1, 185.00),
(4, 1, 2, 550.00), (4, 15, 2, 55.00),
(5, 6, 1, 85.00), (5, 20, 1, 230.00),
(6, 10, 2, 105.00), (6, 5, 2, 260.00),
(7, 18, 1, 180.00), (7, 20, 1, 250.00),
(8, 19, 1, 60.00), (8, 15, 1, 55.00),
(9, 7, 2, 95.00), (9, 14, 1, 350.00),
(10, 2, 2, 400.00), (10, 21, 3, 30.00),
(11, 8, 2, 110.00), (11, 23, 3, 50.00),
(12, 1, 1, 550.00), (12, 24, 1, 75.00),
(13, 25, 4, 20.00), (13, 12, 2, 80.00),
(14, 14, 2, 350.00), (14, 2, 1, 400.00),
(15, 9, 2, 290.00), (15, 13, 6, 45.00),
(16, 5, 1, 260.00), (16, 11, 10, 20.00),
(17, 3, 2, 160.00), (17, 10, 3, 105.00),
(18, 22, 4, 40.00), (18, 18, 1, 180.00),
(19, 1, 1, 550.00), (19, 16, 2, 185.00),
(20, 17, 2, 95.00), (20, 8, 3, 110.00),
(21, 24, 3, 75.00), (21, 19, 3, 60.00),
(22, 4, 2, 65.00), (22, 23, 3, 50.00),
(23, 13, 2, 45.00), (23, 1, 1, 550.00),
(24, 2, 2, 400.00), (24, 12, 1, 80.00),
(25, 15, 1, 55.00), (25, 23, 1, 50.00),
(26, 9, 2, 290.00), (26, 10, 1, 105.00),
(27, 21, 5, 30.00), (27, 18, 1, 180.00),
(28, 5, 2, 260.00), (28, 22, 1, 40.00),
(29, 6, 2, 85.00), (29, 25, 3, 20.00),
(30, 1, 1, 550.00), (30, 8, 1, 110.00);

-- ============================================
-- SECTION 4: VIEWS
-- ============================================
CREATE VIEW vw_OrderSummary AS
SELECT 
    o.Order_ID, 
    c.Customer_Name, 
    o.Total_Amount, 
    o.Status, 
    p.Payment_Mode
FROM ORDERS o
JOIN CUSTOMER c ON o.Customer_ID = c.Customer_ID
JOIN PAYMENT p ON o.Order_ID = p.Order_ID;

CREATE VIEW vw_LowStockProducts AS
SELECT 
    p.Product_Name, 
    p.Stock, 
    s.Supplier_Name
FROM PRODUCT p
JOIN SUPPLIER s ON p.Supplier_ID = s.Supplier_ID
WHERE p.Stock < 50;

CREATE VIEW vw_CustomerSpending AS
SELECT 
    c.Customer_Name, 
    COUNT(o.Order_ID) AS Total_Orders_Placed, 
    SUM(o.Total_Amount) AS Total_Amount_Spent
FROM CUSTOMER c
JOIN ORDERS o ON c.Customer_ID = o.Customer_ID
GROUP BY c.Customer_ID, c.Customer_Name;

CREATE VIEW vw_ProductSalesSummary AS
SELECT 
    p.Product_Name, 
    SUM(oi.Quantity) AS Total_Quantity_Sold, 
    SUM(oi.Quantity * oi.Price) AS Total_Revenue_Generated
FROM PRODUCT p
JOIN ORDER_ITEM oi ON p.Product_ID = oi.Product_ID
JOIN ORDERS o ON oi.Order_ID = o.Order_ID
WHERE o.Status != 'Cancelled'
GROUP BY p.Product_ID, p.Product_Name;

-- ============================================
-- SECTION 5: INDEXES
-- ============================================
CREATE INDEX idx_product_name ON PRODUCT(Product_Name);
CREATE INDEX idx_customer_email ON CUSTOMER(Email);
CREATE INDEX idx_order_date ON ORDERS(Order_Date);

-- ============================================
-- SECTION 6: ADVANCED SQL QUERIES
-- ============================================
-- JOIN Queries (4):
-- Q1: Customer name with their complete order details
SELECT 
    c.Customer_Name, 
    o.Order_ID, 
    o.Order_Date, 
    o.Total_Amount, 
    o.Status
FROM CUSTOMER c
JOIN ORDERS o ON c.Customer_ID = o.Customer_ID;

-- Q2: Product name with its category and supplier
SELECT 
    p.Product_Name, 
    c.Category_Name, 
    s.Supplier_Name
FROM PRODUCT p
JOIN CATEGORY c ON p.Category_ID = c.Category_ID
JOIN SUPPLIER s ON p.Supplier_ID = s.Supplier_ID;

-- Q3: Order with payment info and delivery agent name
SELECT 
    o.Order_ID, 
    p.Payment_Mode, 
    p.Payment_Status, 
    da.Agent_Name
FROM ORDERS o
JOIN PAYMENT p ON o.Order_ID = p.Order_ID
JOIN DELIVERY_AGENT da ON o.Agent_ID = da.Agent_ID;

-- Q4: Full order breakdown (customer + product + quantity + price)
SELECT 
    c.Customer_Name, 
    o.Order_ID, 
    p.Product_Name, 
    oi.Quantity, 
    oi.Price
FROM CUSTOMER c
JOIN ORDERS o ON c.Customer_ID = o.Customer_ID
JOIN ORDER_ITEM oi ON o.Order_ID = oi.Order_ID
JOIN PRODUCT p ON oi.Product_ID = p.Product_ID;

-- SUBQUERIES (3):
-- Q5: Customers who spent more than the average customer spending
SELECT Customer_Name 
FROM vw_CustomerSpending
WHERE Total_Amount_Spent > (SELECT AVG(Total_Amount_Spent) FROM vw_CustomerSpending);

-- Q6: Products that have never been ordered
SELECT Product_Name 
FROM PRODUCT 
WHERE Product_ID NOT IN (SELECT DISTINCT Product_ID FROM ORDER_ITEM);

-- Q7: Orders where payment is still pending
SELECT Order_ID, Total_Amount, Order_Date 
FROM ORDERS 
WHERE Order_ID IN (SELECT Order_ID FROM PAYMENT WHERE Payment_Status = 'Pending');

-- AGGREGATE FUNCTIONS (3):
-- Q8: Total revenue generated from all paid orders
SELECT SUM(Amount) AS Total_Revenue 
FROM PAYMENT 
WHERE Payment_Status = 'Completed';

-- Q9: Average order value per customer
SELECT 
    Customer_ID, 
    AVG(Total_Amount) AS Average_Order_Value
FROM ORDERS
GROUP BY Customer_ID;

-- Q10: Top 5 most ordered products by quantity
SELECT 
    Product_ID, 
    SUM(Quantity) AS Total_Ordered_Quantity
FROM ORDER_ITEM
GROUP BY Product_ID
ORDER BY Total_Ordered_Quantity DESC
LIMIT 5;

-- GROUP BY and HAVING (3):
-- Q11: Customers who placed more than 2 orders
SELECT 
    Customer_ID, 
    COUNT(Order_ID) AS Order_Count
FROM ORDERS
GROUP BY Customer_ID
HAVING COUNT(Order_ID) > 2;

-- Q12: Suppliers supplying more than 3 products
SELECT 
    Supplier_ID, 
    COUNT(Product_ID) AS Product_Count
FROM PRODUCT
GROUP BY Supplier_ID
HAVING COUNT(Product_ID) > 3;

-- Q13: Payment mode wise total revenue
SELECT 
    Payment_Mode, 
    SUM(Amount) AS Total_Revenue
FROM PAYMENT
WHERE Payment_Status = 'Completed'
GROUP BY Payment_Mode;

-- VIEW QUERIES (3):
-- Q14: SELECT from vw_OrderSummary where Status = 'Pending'
SELECT * 
FROM vw_OrderSummary 
WHERE Status = 'Pending';

-- Q15: SELECT from vw_LowStockProducts
SELECT * 
FROM vw_LowStockProducts;

-- Q16: SELECT from vw_CustomerSpending ORDER BY total spent DESC
SELECT * 
FROM vw_CustomerSpending 
ORDER BY Total_Amount_Spent DESC;
