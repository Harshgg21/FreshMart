# FreshMart - Project Presentation & Demonstration Guide

This guide is designed to help you confidently present the **FreshMart** Database Management System to the judges. It breaks down the application into logical user flows, detailing the exact UI actions, the backend REST API routes hit, and the specific SQL queries executed under the hood.

---

## 📊 1. Dashboard & Analytics Engine
**Goal:** Demonstrate aggregation, multi-table joins, and real-time data fetching.

* **Action:** You open the Dashboard tab.
* **What Happens:** The frontend makes parallel asynchronous calls to gather system-wide metrics.
* **API Routes Hit:**
  - `GET /api/products`
  - `GET /api/inventory/low-stock`
  - `GET /api/orders`
  - `GET /api/suppliers`
* **Under the Hood (SQL Queries):**
  ```sql
  -- Fetching total product catalog
  SELECT * FROM PRODUCT;

  -- Finding critical low stock items (Filtering logic)
  SELECT p.Product_ID, p.Product_Name, p.Stock, s.Supplier_Name 
  FROM PRODUCT p 
  LEFT JOIN SUPPLIER s ON p.Supplier_ID = s.Supplier_ID 
  WHERE p.Stock < 50;

  -- Fetching recent transactions with JOINs to resolve Foreign Keys
  SELECT o.*, c.Customer_Name, da.Agent_Name 
  FROM ORDERS o 
  LEFT JOIN CUSTOMER c ON o.Customer_ID = c.Customer_ID 
  LEFT JOIN DELIVERY_AGENT da ON o.Agent_ID = da.Agent_ID;
  ```
* **Talking Point for Judges:** *"The dashboard utilizes Left Joins to instantly map foreign keys (like Customer IDs) to human-readable names. The Javascript engine then processes the `Orders` array to dynamically aggregate the 'Monthly Sales Projections' chart in real-time."*

---

## 🛒 2. POS / Billing Terminal (ACID Transactions)
**Goal:** Demonstrate a robust database transaction, ensuring ACID properties (Atomicity, Consistency, Isolation, Durability) so that stock and payments never get desynced.

* **Action:** You add 3 items to the cart, search for a Walk-in Customer by Email, and click "Checkout & Generate Invoice".
* **What Happens:** 
  1. The system checks if the email exists. If not, it creates a new customer.
  2. The system initiates a strict SQL Transaction to deduct stock, record the order, and save the payment.
* **API Routes Hit:**
  - `POST /api/customers` (If a new email was entered)
  - `POST /api/orders` (The core checkout payload)
* **Under the Hood (SQL Queries):**
  ```sql
  -- 1. Auto-create new customer (if applicable)
  INSERT INTO CUSTOMER (Customer_Name, Email, Phone, Address, Registration_Date, Loyalty_Points) 
  VALUES (?, ?, ?, ?, ?, ?);

  -- 2. Begin strict ACID Transaction
  START TRANSACTION;

  -- 3. Create the Parent Order
  INSERT INTO ORDERS (Order_Date, Total_Amount, Status, Discount, Customer_ID, Agent_ID) 
  VALUES (?, ?, ?, ?, ?, ?);

  -- 4. Insert each item into the Bridging Table
  INSERT INTO ORDER_ITEM (Order_ID, Product_ID, Quantity, Price) VALUES (?, ?, ?, ?);

  -- 5. Atomic Stock Deduction (Consistency check: Stock >= Quantity)
  UPDATE PRODUCT SET Stock = Stock - ? WHERE Product_ID = ? AND Stock >= ?;

  -- 6. Insert Payment Record
  INSERT INTO PAYMENT (Amount, Payment_Mode, Payment_Status, Payment_Date, Order_ID) 
  VALUES (?, ?, ?, ?, ?);

  -- 7. Complete Transaction
  COMMIT;
  ```
* **Talking Point for Judges:** *"This is the most critical part of the system. We use `START TRANSACTION` and `COMMIT`. If a customer tries to buy more stock than we have, the `UPDATE` query fails the `Stock >= ?` condition, which throws an error and triggers a `ROLLBACK`. This guarantees our inventory numbers are never corrupted."*

---

## 👥 3. Customer Management & Foreign Key Safety
**Goal:** Demonstrate CRUD operations and Foreign Key constraints (`ON DELETE SET NULL`).

* **Action:** You navigate to the Customers list and delete a customer who has previously made purchases.
* **API Route Hit:** `DELETE /api/customers/:id`
* **Under the Hood (SQL Queries):**
  ```sql
  DELETE FROM CUSTOMER WHERE Customer_ID = ?;
  ```
* **Talking Point for Judges:** *"Normally, deleting a customer who has existing orders would throw a Foreign Key constraint error (or worse, delete all their financial records via `CASCADE`). To solve this, we used `ON DELETE SET NULL` on the `ORDERS` table. When the customer is deleted, their ID on past receipts safely becomes `null`, turning them into anonymous 'Walk-in' orders and keeping our financial totals perfectly intact."*

---

## ⚡ 4. Database Triggers (Order Auditing)
**Goal:** Demonstrate automated, event-driven database logic.

* **Action:** You change the status of an order in the backend or via a query (e.g., from 'Pending' to 'Shipped').
* **API Route Hit:** `PUT /api/orders/:id/status`
* **Under the Hood (SQL Queries):**
  ```sql
  UPDATE ORDERS SET Status = 'Shipped' WHERE Order_ID = ?;
  ```
* **The Hidden Trigger Action:**
  ```sql
  -- This executes silently within MySQL without the Node.js backend asking it to!
  CREATE TRIGGER trg_OrderStatusChange
  AFTER UPDATE ON ORDERS
  FOR EACH ROW
  BEGIN
      IF OLD.Status != NEW.Status THEN
          INSERT INTO ORDER_AUDIT (Order_ID, Old_Status, New_Status, Changed_At)
          VALUES (NEW.Order_ID, OLD.Status, NEW.Status, NOW());
      END IF;
  END
  ```
* **Talking Point for Judges:** *"To maintain a secure log of delivery status changes without cluttering our backend Node.js code, we implemented an `AFTER UPDATE` Trigger directly in MySQL. Whenever an order's status changes, the database automatically spawns an audit record documenting the exact timestamp and what the status changed from/to."*

---

## 📦 5. Products Catalog (CRUD & Referential Integrity)
**Goal:** Demonstrate data creation and linkage to other tables.

* **Action:** You create a new product and link it to an existing Supplier.
* **API Route Hit:** `POST /api/products`
* **Under the Hood (SQL Queries):**
  ```sql
  INSERT INTO PRODUCT (Product_Name, Price, Stock, Category_ID, Supplier_ID) 
  VALUES (?, ?, ?, ?, ?);
  ```
* **Talking Point for Judges:** *"When registering a product, the `Supplier_ID` and `Category_ID` act as Foreign Keys linking to the `SUPPLIER` and `CATEGORY` tables. This creates a Normalized Database Structure, preventing data duplication. If a supplier's name or a category's name changes, we only update their respective tables, and all linked products instantly reflect the correct information."*

---

### 💡 Presentation Tips:
1. **Show the UI first**, perform the action, and then explain the SQL behind it.
2. **Emphasize the Checkout Transaction:** It is the most impressive database concept (ACID). Mention that the stock deduction is "Atomic".
3. **Showcase the Error Handling:** Purposely try to add more items to the cart than are in stock to show how the system blocks it.
4. **Mention the Triggers:** Judges love Triggers. Even if there is no UI button for the Audit log, explain that the backend is securely tracking state changes automatically.
