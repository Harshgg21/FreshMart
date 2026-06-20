# UNIVERSITY DATABASE MANAGEMENT SYSTEMS (DBMS) COURSE PROJECT REPORT

---

## 📝 PROJECT METADATA
- **Project Name**: FreshMart
- **Sub-title**: Smart Grocery Management Made Simple
- **Course Code & Title**: [INSERT COURSE CODE, e.g., CS-202 Database Systems]
- **Department**: Department of Computer Science & Engineering
- **Submitted By**:
  - Name: [INSERT STUDENT NAME]
  - Roll Number / UID: [INSERT ROLL NUMBER]
  - Semester / Section: 2nd Semester / [INSERT SECTION]
- **Submitted To**:
  - Instructor Name: [INSERT INSTRUCTOR NAME]
  - Date of Submission: [INSERT DATE]

---

## 📘 1. INTRODUCTION & PROBLEM DEFINITION
Traditional grocery inventory management systems suffer from data redundancy, stock level discrepancies, slow billing times, and a lack of real-time monitoring. 

**FreshMart** is a simulated relational database management system designed to address these issues by providing:
1. Structured entity storage for products, suppliers, customers, and transactions.
2. Invariant constraints (e.g., preventing checkout when stock levels are insufficient).
3. Automated restocking alerts using threshold parameters.
4. Sales aggregates grouping transactions by month and category to assist store operators.

---

## 📐 2. SYSTEM ARCHITECTURE & ER DIAGRAM

### 2.1 Entity Relationship Model Description
The system models five core entities:
1. **Product**: Representing stock items sold.
2. **Supplier**: Vendors supplying product categories.
3. **Customer**: Shoppers registered in the loyalty system.
4. **Orders**: Recorded customer purchase transactions.
5. **OrderItems (Weak Entity)**: Dependent on Orders, listing itemized purchase rows.

### 2.2 Mermaid Entity Relationship Diagram
You can include this diagram directly in your report:

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDERS : places
    SUPPLIER ||--o{ PRODUCT : supplies
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCT ||--o{ ORDER_ITEMS : "listed in"
    
    CUSTOMER {
        string c_id PK
        string name
        string phone
        string email
        int visits
        decimal total_spent
    }
    
    SUPPLIER {
        string s_id PK
        string name
        string contact_person
        string email
        string category
    }
    
    PRODUCT {
        string p_id PK
        string name
        string category
        decimal price
        int stock
        int min_stock
        string supplier_id FK
    }
    
    ORDERS {
        string o_id PK
        string customer_name
        date order_date
        decimal total_price
        int qty
        string status
        string payment_status
    }
    
    ORDER_ITEMS {
        string o_id FK
        string p_id FK
        int quantity
        decimal unit_price
    }
```

---

## 💾 3. RELATIONAL SCHEMA DESIGN

The Entity Relationship diagram is mapped into the following relational schemas in **Third Normal Form (3NF)**:

### 1. Customer Relation
- **Schema**: `Customer` ( **c_id** VARCHAR(10), name VARCHAR(50), phone VARCHAR(15) UNIQUE, email VARCHAR(50), visits INT DEFAULT 0, total_spent DECIMAL(10,2) DEFAULT 0.00 )
- **Primary Key**: `c_id`

### 2. Supplier Relation
- **Schema**: `Supplier` ( **s_id** VARCHAR(10), name VARCHAR(50), contact_person VARCHAR(50), email VARCHAR(50), category VARCHAR(30) )
- **Primary Key**: `s_id`

### 3. Product Relation
- **Schema**: `Product` ( **p_id** VARCHAR(10), name VARCHAR(50), category VARCHAR(30), price DECIMAL(8,2), stock INT, min_stock INT, *supplier_id* VARCHAR(10) )
- **Primary Key**: `p_id`
- **Foreign Key**: `supplier_id` references `Supplier(s_id)` ON DELETE SET NULL
- **Constraints**: `CHECK (stock >= 0)`, `CHECK (price >= 0.00)`

### 4. Orders Relation
- **Schema**: `Orders` ( **o_id** VARCHAR(10), customer_name VARCHAR(50), order_date DATE, total_price DECIMAL(10,2), qty INT, status VARCHAR(20), payment_status VARCHAR(20) )
- **Primary Key**: `o_id`

---

## 🔍 4. SAMPLE SQL QUERIES & SCHEMAS

### 4.1 SQL Schema Creation Scripts (DDL)
```sql
CREATE TABLE Supplier (
    s_id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    contact_person VARCHAR(50),
    email VARCHAR(50),
    category VARCHAR(30)
);

CREATE TABLE Product (
    p_id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    category VARCHAR(30),
    price DECIMAL(8,2) NOT NULL CHECK (price >= 0),
    stock INT NOT NULL CHECK (stock >= 0),
    min_stock INT DEFAULT 10,
    supplier_id VARCHAR(10),
    FOREIGN KEY (supplier_id) REFERENCES Supplier(s_id) ON DELETE SET NULL
);
```

### 4.2 Aggregation and Analytical Queries (DML)
To calculate statistics for the dashboard:

```sql
-- Query 1: Total Revenue Generated from Paid Transactions
SELECT SUM(total_price) AS Total_Revenue 
FROM Orders 
WHERE payment_status = 'Paid';

-- Query 2: List Low Stock Items Violating Safety Threshold
SELECT name, stock, min_stock 
FROM Product 
WHERE stock <= min_stock;

-- Query 3: Monthly Sales Aggregation for Bar Chart
SELECT STRFTIME('%m', order_date) AS Month, SUM(total_price) AS Monthly_Sales
FROM Orders
GROUP BY STRFTIME('%m', order_date);
```

### 4.3 Database Triggers & Constraints
Simulating a trigger to log restocking transactions:

```sql
DELIMITER //
CREATE TRIGGER RestockAuditAfterUpdate
AFTER UPDATE ON Product
FOR EACH ROW
BEGIN
    IF NEW.stock <= NEW.min_stock AND OLD.stock > NEW.min_stock THEN
        INSERT INTO RestockAlertsLog (p_id, alert_date, current_stock)
        VALUES (NEW.p_id, CURDATE(), NEW.stock);
    END IF;
END //
DELIMITER ;
```

---

## 🧪 5. SYSTEM VERIFICATION & TESTING

| Test Case ID | Feature Tested | Input Parameters | Expected Behavior | Actual Behavior | Status |
|---|---|---|---|---|---|
| **TC-01** | Operator Login Verification | Username: `admin`<br>Password: `admin123` | Redirects operator to `dashboard.html` showing store stats. | Verified | Passed |
| **TC-02** | Product Registry (INSERT) | Name: `Fresh Basil`<br>Price: `$1.99`<br>Stock: `50` | Row successfully added to product table. | Verified | Passed |
| **TC-03** | Low Stock Warning Trigger | Reduce stock level of Salmon from `5` to `2` (min_stock = 6). | Product status badge changes to 'Low Stock'. Alert notification fires. | Verified | Passed |
| **TC-04** | Constraint Enforcement | Attempt to purchase 10 Avocados when only 3 are in stock. | Basket blocks transaction. Alert shows insufficient stock. | Verified | Passed |
| **TC-05** | Billing & POS Checkout | Customer: `John Doe`<br>1x Organic Honey ($12.50)<br>Tax: `8%` | Stock decrements by 1. Order record is generated. Loyalty spent updates. | Verified | Passed |
| **TC-06** | State Persistence | Add product, navigate to billing page, check product list. | The added product persists in the POS list via URL state serialization. | Verified | Passed |
