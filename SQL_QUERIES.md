# 📦 FreshMart — SQL Queries Documentation

> **Project:** FreshMart — Smart Grocery Management System  
> **Database:** MySQL  
> **Schema:** `FreshMart`  
> **Subject:** Database Management Systems (DBMS)

---

## 📋 Table of Contents

1. [Database Setup](#1-database-setup)
2. [DDL — Table Creation](#2-ddl--table-creation)
3. [DML — Data Insertion](#3-dml--data-insertion)
4. [Verification Queries & Expected Output](#4-verification-queries--expected-output)
5. [Schema Summary](#5-schema-summary)
6. [Foreign Key Relationship Map](#6-foreign-key-relationship-map)
7. [ER Diagram](#7-er-diagram)

---

## 1. Database Setup

```sql
USE FreshMart;
```

---

## 2. DDL — Table Creation

### 2.1 CATEGORY Table

```sql
CREATE TABLE CATEGORY (
    Category_ID   INT          PRIMARY KEY,
    Category_Name VARCHAR(100) NOT NULL,
    Description   VARCHAR(255)
);
```

### 2.2 SUPPLIER Table

```sql
CREATE TABLE SUPPLIER (
    Supplier_ID   INT          PRIMARY KEY,
    Supplier_Name VARCHAR(100) NOT NULL,
    Contact_No    VARCHAR(15),
    Address       VARCHAR(255)
);
```

### 2.3 PRODUCT Table

```sql
CREATE TABLE PRODUCT (
    Product_ID   INT            PRIMARY KEY,
    Product_Name VARCHAR(100)   NOT NULL,
    Price        DECIMAL(10,2),
    Stock        INT,
    Category_ID  INT,
    Supplier_ID  INT,

    FOREIGN KEY (Category_ID) REFERENCES CATEGORY(Category_ID),
    FOREIGN KEY (Supplier_ID) REFERENCES SUPPLIER(Supplier_ID)
);
```

### 2.4 CUSTOMER Table

```sql
CREATE TABLE CUSTOMER (
    Customer_ID       INT          PRIMARY KEY,
    Customer_Name     VARCHAR(100) NOT NULL,
    Email             VARCHAR(100) UNIQUE,
    Phone             VARCHAR(15),
    Address           VARCHAR(255),
    Registration_Date DATE
);
```

### 2.5 DELIVERY_AGENT Table

```sql
CREATE TABLE DELIVERY_AGENT (
    Agent_ID   INT          PRIMARY KEY,
    Agent_Name VARCHAR(100) NOT NULL,
    Phone      VARCHAR(15),
    Vehicle_No VARCHAR(20)
);
```

### 2.6 ORDERS Table

```sql
CREATE TABLE ORDERS (
    Order_ID     INT            PRIMARY KEY,
    Order_Date   DATE,
    Total_Amount DECIMAL(10,2),
    Status       VARCHAR(30),
    Customer_ID  INT,
    Agent_ID     INT,

    FOREIGN KEY (Customer_ID) REFERENCES CUSTOMER(Customer_ID),
    FOREIGN KEY (Agent_ID)    REFERENCES DELIVERY_AGENT(Agent_ID)
);
```

### 2.7 PAYMENT Table

```sql
CREATE TABLE PAYMENT (
    Payment_ID     INT            PRIMARY KEY,
    Amount         DECIMAL(10,2),
    Payment_Mode   VARCHAR(30),
    Payment_Status VARCHAR(30),
    Payment_Date   DATE,
    Order_ID       INT UNIQUE,

    FOREIGN KEY (Order_ID) REFERENCES ORDERS(Order_ID)
);
```

### 2.8 ORDER_ITEM Table *(Junction / Weak Entity)*

```sql
CREATE TABLE ORDER_ITEM (
    Order_ID   INT,
    Product_ID INT,
    Quantity   INT,
    Price      DECIMAL(10,2),

    PRIMARY KEY (Order_ID, Product_ID),

    FOREIGN KEY (Order_ID)   REFERENCES ORDERS(Order_ID),
    FOREIGN KEY (Product_ID) REFERENCES PRODUCT(Product_ID)
);
```

---

## 3. DML — Data Insertion

### 3.1 INSERT INTO CATEGORY

```sql
INSERT INTO CATEGORY VALUES
(1, 'Dairy',     'Milk and dairy products'),
(2, 'Beverages', 'Tea, coffee and drinks'),
(3, 'Bakery',    'Bread and baked products'),
(4, 'Grocery',   'Daily grocery items'),
(5, 'Snacks',    'Packaged snacks');
```

### 3.2 INSERT INTO SUPPLIER

```sql
INSERT INTO SUPPLIER VALUES
(1, 'ABC Foods',              '9876500001', 'Bangalore'),
(2, 'Fresh Supply Co.',       '9876500002', 'Delhi'),
(3, 'Daily Essentials Ltd.',  '9876500003', 'Mumbai'),
(4, 'Green Farms',            '9876500004', 'Pune'),
(5, 'Urban Grocers',          '9876500005', 'Chennai');
```

### 3.3 INSERT INTO PRODUCT

```sql
INSERT INTO PRODUCT VALUES
(1,  'Rice',        60.00,  100, 4, 1),
(2,  'Wheat Flour', 50.00,  120, 4, 1),
(3,  'Sugar',       45.00,  150, 3, 2),
(4,  'Milk',        30.00,  200, 1, 3),
(5,  'Bread',       40.00,   90, 3, 2),
(6,  'Eggs',        70.00,   80, 1, 4),
(7,  'Cooking Oil', 150.00,  75, 4, 5),
(8,  'Tea Powder',  120.00,  60, 2, 1),
(9,  'Coffee',      250.00,  50, 2, 3),
(10, 'Biscuits',    25.00,  180, 5, 2);
```

### 3.4 INSERT INTO CUSTOMER

```sql
INSERT INTO CUSTOMER VALUES
(1, 'Rahul Sharma', 'rahul@gmail.com', '9876543210', 'Bangalore', '2025-01-01'),
(2, 'Priya Verma',  'priya@gmail.com', '9876543211', 'Delhi',     '2025-01-02'),
(3, 'Aman Gupta',   'aman@gmail.com',  '9876543212', 'Mumbai',    '2025-01-03'),
(4, 'Sneha Singh',  'sneha@gmail.com', '9876543213', 'Pune',      '2025-01-04'),
(5, 'Karan Mehta',  'karan@gmail.com', '9876543214', 'Chennai',   '2025-01-05');
```

### 3.5 INSERT INTO DELIVERY_AGENT

```sql
INSERT INTO DELIVERY_AGENT VALUES
(1, 'Ravi Kumar',    '9000000001', 'KA01AB1001'),
(2, 'Amit Singh',    '9000000002', 'KA01AB1002'),
(3, 'Suresh Patel',  '9000000003', 'KA01AB1003'),
(4, 'Rohit Das',     '9000000004', 'KA01AB1004'),
(5, 'Vikram Sharma', '9000000005', 'KA01AB1005');
```

### 3.6 INSERT INTO ORDERS

```sql
INSERT INTO ORDERS VALUES
(1,  '2025-03-01', 180.00, 'Delivered', 1, 1),
(2,  '2025-03-02', 250.00, 'Delivered', 2, 2),
(3,  '2025-03-03',  90.00, 'Pending',   3, 3),
(4,  '2025-03-04', 300.00, 'Delivered', 4, 4),
(5,  '2025-03-05', 420.00, 'Delivered', 5, 5),
(6,  '2025-03-06', 150.00, 'Pending',   1, 2),
(7,  '2025-03-07', 210.00, 'Delivered', 2, 3),
(8,  '2025-03-08', 350.00, 'Delivered', 3, 4),
(9,  '2025-03-09', 120.00, 'Pending',   4, 5),
(10, '2025-03-10', 275.00, 'Delivered', 5, 1);
```

### 3.7 INSERT INTO PAYMENT

```sql
INSERT INTO PAYMENT VALUES
(1,  180.00, 'UPI',  'Paid',    '2025-03-01', 1),
(2,  250.00, 'Card', 'Paid',    '2025-03-02', 2),
(3,   90.00, 'Cash', 'Pending', '2025-03-03', 3),
(4,  300.00, 'UPI',  'Paid',    '2025-03-04', 4),
(5,  420.00, 'Card', 'Paid',    '2025-03-05', 5),
(6,  150.00, 'Cash', 'Pending', '2025-03-06', 6),
(7,  210.00, 'UPI',  'Paid',    '2025-03-07', 7),
(8,  350.00, 'Card', 'Paid',    '2025-03-08', 8),
(9,  120.00, 'Cash', 'Pending', '2025-03-09', 9),
(10, 275.00, 'UPI',  'Paid',    '2025-03-10', 10);
```

### 3.8 INSERT INTO ORDER_ITEM

```sql
INSERT INTO ORDER_ITEM VALUES
-- Order 1 (Rahul Sharma)
(1, 1, 2, 120.00),   -- 2× Rice     @ ₹60
(1, 4, 2,  60.00),   -- 2× Milk     @ ₹30

-- Order 2 (Priya Verma)
(2, 7, 1, 150.00),   -- 1× Cooking Oil  @ ₹150
(2, 8, 1, 120.00),   -- 1× Tea Powder   @ ₹120

-- Order 3 (Aman Gupta)
(3, 5, 1,  40.00),   -- 1× Bread     @ ₹40
(3, 10, 2, 50.00),   -- 2× Biscuits  @ ₹25

-- Order 4 (Sneha Singh)
(4, 1, 3, 180.00),   -- 3× Rice  @ ₹60
(4, 6, 1,  70.00),   -- 1× Eggs  @ ₹70

-- Order 5 (Karan Mehta)
(5, 7, 2, 300.00),   -- 2× Cooking Oil  @ ₹150
(5, 9, 1, 250.00),   -- 1× Coffee       @ ₹250

-- Order 6 (Rahul Sharma)
(6, 4, 3,  90.00),   -- 3× Milk      @ ₹30
(6, 10, 2, 50.00),   -- 2× Biscuits  @ ₹25

-- Order 7 (Priya Verma)
(7, 2, 2, 100.00),   -- 2× Wheat Flour  @ ₹50
(7, 8, 1, 120.00),   -- 1× Tea Powder   @ ₹120

-- Order 8 (Aman Gupta)
(8, 1, 2, 120.00),   -- 2× Rice         @ ₹60
(8, 7, 1, 150.00),   -- 1× Cooking Oil  @ ₹150

-- Order 9 (Sneha Singh)
(9, 4, 2,  60.00),   -- 2× Milk  @ ₹30
(9, 5, 1,  40.00),   -- 1× Bread @ ₹40

-- Order 10 (Karan Mehta)
(10, 6, 2, 140.00),  -- 2× Eggs        @ ₹70
(10, 8, 1, 120.00);  -- 1× Tea Powder  @ ₹120
```

---

## 4. Verification Queries & Expected Output

### 4.1 Show All Tables

```sql
SHOW TABLES;
```

**Expected Output:**

| Tables_in_FreshMart |
|---|
| CATEGORY |
| CUSTOMER |
| DELIVERY_AGENT |
| ORDER_ITEM |
| ORDERS |
| PAYMENT |
| PRODUCT |
| SUPPLIER |

> ✅ **8 tables** created successfully.

---

### 4.2 SELECT * FROM CATEGORY

```sql
SELECT * FROM CATEGORY;
```

**Expected Output:**

| Category_ID | Category_Name | Description |
|---|---|---|
| 1 | Dairy | Milk and dairy products |
| 2 | Beverages | Tea, coffee and drinks |
| 3 | Bakery | Bread and baked products |
| 4 | Grocery | Daily grocery items |
| 5 | Snacks | Packaged snacks |

> ✅ **5 rows** returned.

---

### 4.3 SELECT * FROM SUPPLIER

```sql
SELECT * FROM SUPPLIER;
```

**Expected Output:**

| Supplier_ID | Supplier_Name | Contact_No | Address |
|---|---|---|---|
| 1 | ABC Foods | 9876500001 | Bangalore |
| 2 | Fresh Supply Co. | 9876500002 | Delhi |
| 3 | Daily Essentials Ltd. | 9876500003 | Mumbai |
| 4 | Green Farms | 9876500004 | Pune |
| 5 | Urban Grocers | 9876500005 | Chennai |

> ✅ **5 rows** returned.

---

### 4.4 SELECT * FROM PRODUCT

```sql
SELECT * FROM PRODUCT;
```

**Expected Output:**

| Product_ID | Product_Name | Price | Stock | Category_ID | Supplier_ID |
|---|---|---|---|---|---|
| 1 | Rice | 60.00 | 100 | 4 | 1 |
| 2 | Wheat Flour | 50.00 | 120 | 4 | 1 |
| 3 | Sugar | 45.00 | 150 | 3 | 2 |
| 4 | Milk | 30.00 | 200 | 1 | 3 |
| 5 | Bread | 40.00 | 90 | 3 | 2 |
| 6 | Eggs | 70.00 | 80 | 1 | 4 |
| 7 | Cooking Oil | 150.00 | 75 | 4 | 5 |
| 8 | Tea Powder | 120.00 | 60 | 2 | 1 |
| 9 | Coffee | 250.00 | 50 | 2 | 3 |
| 10 | Biscuits | 25.00 | 180 | 5 | 2 |

> ✅ **10 rows** returned.

---

### 4.5 SELECT * FROM CUSTOMER

```sql
SELECT * FROM CUSTOMER;
```

**Expected Output:**

| Customer_ID | Customer_Name | Email | Phone | Address | Registration_Date |
|---|---|---|---|---|---|
| 1 | Rahul Sharma | rahul@gmail.com | 9876543210 | Bangalore | 2025-01-01 |
| 2 | Priya Verma | priya@gmail.com | 9876543211 | Delhi | 2025-01-02 |
| 3 | Aman Gupta | aman@gmail.com | 9876543212 | Mumbai | 2025-01-03 |
| 4 | Sneha Singh | sneha@gmail.com | 9876543213 | Pune | 2025-01-04 |
| 5 | Karan Mehta | karan@gmail.com | 9876543214 | Chennai | 2025-01-05 |

> ✅ **5 rows** returned.

---

### 4.6 SELECT * FROM DELIVERY_AGENT

```sql
SELECT * FROM DELIVERY_AGENT;
```

**Expected Output:**

| Agent_ID | Agent_Name | Phone | Vehicle_No |
|---|---|---|---|
| 1 | Ravi Kumar | 9000000001 | KA01AB1001 |
| 2 | Amit Singh | 9000000002 | KA01AB1002 |
| 3 | Suresh Patel | 9000000003 | KA01AB1003 |
| 4 | Rohit Das | 9000000004 | KA01AB1004 |
| 5 | Vikram Sharma | 9000000005 | KA01AB1005 |

> ✅ **5 rows** returned.

---

### 4.7 SELECT * FROM ORDERS

```sql
SELECT * FROM ORDERS;
```

**Expected Output:**

| Order_ID | Order_Date | Total_Amount | Status | Customer_ID | Agent_ID |
|---|---|---|---|---|---|
| 1 | 2025-03-01 | 180.00 | Delivered | 1 | 1 |
| 2 | 2025-03-02 | 250.00 | Delivered | 2 | 2 |
| 3 | 2025-03-03 | 90.00 | Pending | 3 | 3 |
| 4 | 2025-03-04 | 300.00 | Delivered | 4 | 4 |
| 5 | 2025-03-05 | 420.00 | Delivered | 5 | 5 |
| 6 | 2025-03-06 | 150.00 | Pending | 1 | 2 |
| 7 | 2025-03-07 | 210.00 | Delivered | 2 | 3 |
| 8 | 2025-03-08 | 350.00 | Delivered | 3 | 4 |
| 9 | 2025-03-09 | 120.00 | Pending | 4 | 5 |
| 10 | 2025-03-10 | 275.00 | Delivered | 5 | 1 |

> ✅ **10 rows** returned.

---

### 4.8 SELECT * FROM PAYMENT

```sql
SELECT * FROM PAYMENT;
```

**Expected Output:**

| Payment_ID | Amount | Payment_Mode | Payment_Status | Payment_Date | Order_ID |
|---|---|---|---|---|---|
| 1 | 180.00 | UPI | Paid | 2025-03-01 | 1 |
| 2 | 250.00 | Card | Paid | 2025-03-02 | 2 |
| 3 | 90.00 | Cash | Pending | 2025-03-03 | 3 |
| 4 | 300.00 | UPI | Paid | 2025-03-04 | 4 |
| 5 | 420.00 | Card | Paid | 2025-03-05 | 5 |
| 6 | 150.00 | Cash | Pending | 2025-03-06 | 6 |
| 7 | 210.00 | UPI | Paid | 2025-03-07 | 7 |
| 8 | 350.00 | Card | Paid | 2025-03-08 | 8 |
| 9 | 120.00 | Cash | Pending | 2025-03-09 | 9 |
| 10 | 275.00 | UPI | Paid | 2025-03-10 | 10 |

> ✅ **10 rows** returned.  
> ✅ PAYMENT amounts **match** ORDERS totals for all 10 records.  
> ✅ `Order_ID` column is `UNIQUE` — each order has exactly one payment.

---

### 4.9 SELECT * FROM ORDER_ITEM

```sql
SELECT * FROM ORDER_ITEM;
```

**Expected Output:**

| Order_ID | Product_ID | Quantity | Price |
|---|---|---|---|
| 1 | 1 | 2 | 120.00 |
| 1 | 4 | 2 | 60.00 |
| 2 | 7 | 1 | 150.00 |
| 2 | 8 | 1 | 120.00 |
| 3 | 5 | 1 | 40.00 |
| 3 | 10 | 2 | 50.00 |
| 4 | 1 | 3 | 180.00 |
| 4 | 6 | 1 | 70.00 |
| 5 | 7 | 2 | 300.00 |
| 5 | 9 | 1 | 250.00 |
| 6 | 4 | 3 | 90.00 |
| 6 | 10 | 2 | 50.00 |
| 7 | 2 | 2 | 100.00 |
| 7 | 8 | 1 | 120.00 |
| 8 | 1 | 2 | 120.00 |
| 8 | 7 | 1 | 150.00 |
| 9 | 4 | 2 | 60.00 |
| 9 | 5 | 1 | 40.00 |
| 10 | 6 | 2 | 140.00 |
| 10 | 8 | 1 | 120.00 |

> ✅ **20 rows** returned.  
> ✅ Composite `PRIMARY KEY (Order_ID, Product_ID)` — no duplicate entries per order.

---

## 5. Schema Summary

| Table | Rows | Primary Key | Foreign Keys |
|---|---|---|---|
| CATEGORY | 5 | `Category_ID` | — |
| SUPPLIER | 5 | `Supplier_ID` | — |
| PRODUCT | 10 | `Product_ID` | → CATEGORY, → SUPPLIER |
| CUSTOMER | 5 | `Customer_ID` | — |
| DELIVERY_AGENT | 5 | `Agent_ID` | — |
| ORDERS | 10 | `Order_ID` | → CUSTOMER, → DELIVERY_AGENT |
| PAYMENT | 10 | `Payment_ID` | → ORDERS (UNIQUE) |
| ORDER_ITEM | 20 | `(Order_ID, Product_ID)` | → ORDERS, → PRODUCT |
| **Total** | **70** | | |

---

## 6. Foreign Key Relationship Map

```
CATEGORY ──────────────────────┐
                               ↓
SUPPLIER ──────────────────→ PRODUCT ──────────────────┐
                                                       ↓
CUSTOMER ──────────────────→ ORDERS ←────────── ORDER_ITEM
                               │
DELIVERY_AGENT ───────────────┘
                               │
                               ↓
                           PAYMENT (1:1 with ORDERS)
```

| Relationship | Type | Description |
|---|---|---|
| CATEGORY → PRODUCT | 1 : N | One category has many products |
| SUPPLIER → PRODUCT | 1 : N | One supplier provides many products |
| CUSTOMER → ORDERS | 1 : N | One customer can place many orders |
| DELIVERY_AGENT → ORDERS | 1 : N | One agent can deliver many orders |
| ORDERS → PAYMENT | 1 : 1 | Each order has exactly one payment |
| ORDERS → ORDER_ITEM | 1 : N | One order contains many line items |
| PRODUCT → ORDER_ITEM | 1 : N | One product appears in many order items |

---

## 7. ER Diagram

> The diagram below represents the Entity-Relationship model of the FreshMart database,
> matching the visual ER Diagram provided for this project.

```mermaid
erDiagram
    CUSTOMER {
        int     Customer_ID       PK
        varchar Customer_Name
        varchar Email
        varchar Phone
        varchar Address
        date    Registration_Date
    }

    ORDERS {
        int     Order_ID     PK
        date    Order_Date
        decimal Total_Amount
        varchar Status
        int     Customer_ID  FK
        int     Agent_ID     FK
    }

    ORDER_ITEM {
        int     Order_ID    FK
        int     Product_ID  FK
        int     Quantity
        decimal Price
    }

    PRODUCT {
        int     Product_ID   PK
        varchar Product_Name
        decimal Price
        int     Stock
        int     Category_ID  FK
        int     Supplier_ID  FK
    }

    CATEGORY {
        int     Category_ID   PK
        varchar Category_Name
        varchar Description
    }

    SUPPLIER {
        int     Supplier_ID   PK
        varchar Supplier_Name
        varchar Contact_No
        varchar Address
    }

    DELIVERY_AGENT {
        int     Agent_ID   PK
        varchar Agent_Name
        varchar Phone
        varchar Vehicle_No
    }

    PAYMENT {
        int     Payment_ID     PK
        decimal Amount
        varchar Payment_Mode
        varchar Payment_Status
        date    Payment_Date
        int     Order_ID       FK
    }

    CUSTOMER      ||--o{ ORDERS      : "Places (1 to Many)"
    ORDERS        ||--|{ ORDER_ITEM  : "Contains (1 to Many)"
    ORDER_ITEM    }o--||  PRODUCT    : "References (Many to 1)"
    PRODUCT       }o--||  CATEGORY   : "Belongs To (Many to 1)"
    PRODUCT       }o--||  SUPPLIER   : "Supplied By (Many to 1)"
    ORDERS        ||--||  PAYMENT    : "Has (1 to 1)"
    ORDERS        }o--||  DELIVERY_AGENT : "Delivered By (Many to 1)"
```

### Relationships Summary

| Relationship | Cardinality | Description |
|---|---|---|
| CUSTOMER → ORDERS | 1 : N | One customer places many orders |
| ORDERS → ORDER_ITEM | 1 : N | One order contains many order items |
| PRODUCT → ORDER_ITEM | 1 : N | One product appears in many order items |
| CATEGORY → PRODUCT | 1 : N | One category has many products |
| SUPPLIER → PRODUCT | 1 : N | One supplier supplies many products |
| ORDERS → PAYMENT | 1 : 1 | Each order has exactly one payment |
| DELIVERY_AGENT → ORDERS | 1 : N | One delivery agent delivers many orders |

---

*Document generated for FreshMart — 2nd Semester DBMS Project*
