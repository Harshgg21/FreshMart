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
    Category_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Category_Name VARCHAR(100) NOT NULL,
    Description   VARCHAR(255)
);
```

### 2.2 SUPPLIER Table

```sql
CREATE TABLE SUPPLIER (
    Supplier_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Supplier_Name VARCHAR(100) NOT NULL,
    Contact_No    VARCHAR(15),
    Address       VARCHAR(255),
    GST_Number    VARCHAR(20)
);
```

### 2.3 PRODUCT Table

```sql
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
```

### 2.4 CUSTOMER Table

```sql
CREATE TABLE CUSTOMER (
    Customer_ID       INT AUTO_INCREMENT PRIMARY KEY,
    Customer_Name     VARCHAR(100) NOT NULL,
    Email             VARCHAR(100) UNIQUE,
    Phone             VARCHAR(15),
    Address           VARCHAR(255),
    Registration_Date DATE,
    Loyalty_Points    INT          DEFAULT 0,
    Loyalty_Tier      VARCHAR(20)  DEFAULT 'Standard'
);
```

### 2.5 DELIVERY_AGENT Table

```sql
CREATE TABLE DELIVERY_AGENT (
    Agent_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Agent_Name VARCHAR(100) NOT NULL,
    Phone      VARCHAR(15),
    Vehicle_No VARCHAR(20)
);
```

### 2.6 ORDERS Table

```sql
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
```

### 2.7 PAYMENT Table

```sql
CREATE TABLE PAYMENT (
    Payment_ID     INT AUTO_INCREMENT PRIMARY KEY,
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

### 2.9 ORDER_AUDIT Table

```sql
CREATE TABLE ORDER_AUDIT (
    Audit_ID   INT AUTO_INCREMENT PRIMARY KEY,
    Order_ID   INT,
    Old_Status VARCHAR(30),
    New_Status VARCHAR(30),
    Changed_At TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (Order_ID) REFERENCES ORDERS(Order_ID)
);
```

---

## 3. DML — Data Insertion

### 3.1 INSERT INTO CATEGORY (8 records)
*(Detailed records available in freshmart.sql)*

### 3.2 INSERT INTO SUPPLIER (10 records)
*(Detailed records available in freshmart.sql)*

### 3.3 INSERT INTO PRODUCT (25 records)
*(Detailed records available in freshmart.sql)*

### 3.4 INSERT INTO CUSTOMER (20 records)
*(Detailed records available in freshmart.sql)*

### 3.5 INSERT INTO DELIVERY_AGENT (8 records)
*(Detailed records available in freshmart.sql)*

### 3.6 INSERT INTO ORDERS (30 records)
*(Detailed records available in freshmart.sql)*

### 3.7 INSERT INTO PAYMENT (30 records)
*(Detailed records available in freshmart.sql)*

### 3.8 INSERT INTO ORDER_ITEM (60 records)
*(Detailed records available in freshmart.sql)*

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
| ORDER_AUDIT |
| ORDER_ITEM |
| ORDERS |
| PAYMENT |
| PRODUCT |
| SUPPLIER |

> ✅ **9 tables** created successfully.

---

## 5. Schema Summary

| Table | Rows | Primary Key | Foreign Keys |
|---|---|---|---|
| CATEGORY | 8 | `Category_ID` | — |
| SUPPLIER | 10 | `Supplier_ID` | — |
| PRODUCT | 25 | `Product_ID` | → CATEGORY, → SUPPLIER |
| CUSTOMER | 20 | `Customer_ID` | — |
| DELIVERY_AGENT | 8 | `Agent_ID` | — |
| ORDERS | 30 | `Order_ID` | → CUSTOMER, → DELIVERY_AGENT |
| PAYMENT | 30 | `Payment_ID` | → ORDERS (UNIQUE) |
| ORDER_ITEM | 60 | `(Order_ID, Product_ID)` | → ORDERS, → PRODUCT |
| ORDER_AUDIT | 0 | `Audit_ID` | → ORDERS |
| **Total** | **191** | | |

---

## 6. Foreign Key Relationship Map

```
CATEGORY ──────────────────────┐
                               ↓
SUPPLIER ──────────────────→ PRODUCT ──────────────────┐
                                                       ↓
CUSTOMER ──────────────────→ ORDERS ←────────── ORDER_ITEM
                               │   │
DELIVERY_AGENT ───────────────┘   └──────────→ ORDER_AUDIT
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
| ORDERS → ORDER_AUDIT | 1 : N | One order can have many audit logs |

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
        int     Loyalty_Points
        varchar Loyalty_Tier
    }

    ORDERS {
        int     Order_ID     PK
        date    Order_Date
        decimal Total_Amount
        varchar Status
        decimal Discount
        int     Customer_ID  FK
        int     Agent_ID     FK
    }

    ORDER_ITEM {
        int     Order_ID    PK,FK
        int     Product_ID  PK,FK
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
        varchar GST_Number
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

    ORDER_AUDIT {
        int     Audit_ID    PK
        int     Order_ID    FK
        varchar Old_Status
        varchar New_Status
        timestamp Changed_At
    }

    CUSTOMER      ||--o{ ORDERS      : "Places (1 to Many)"
    ORDERS        ||--|{ ORDER_ITEM  : "Contains (1 to Many)"
    ORDER_ITEM    }o--||  PRODUCT    : "References (Many to 1)"
    PRODUCT       }o--||  CATEGORY   : "Belongs To (Many to 1)"
    PRODUCT       }o--||  SUPPLIER   : "Supplied By (Many to 1)"
    ORDERS        ||--||  PAYMENT    : "Has (1 to 1)"
    ORDERS        ||--o{ ORDER_AUDIT : "Logged In (1 to Many)"
    ORDERS        }o--||  DELIVERY_AGENT : "Delivered By (Many to 1)"
```
