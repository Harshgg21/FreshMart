# FreshMart - Smart Grocery Management Made Simple

**FreshMart** is a comprehensive, university-level Database Management Systems (DBMS) Capstone Project. It provides a full-stack, real-world application of a relational grocery store management database using a robust Node.js/Express REST API backend, a MySQL database, and a clean Vanilla JavaScript frontend.

---

## 🎓 Academic Metadata
- **Subject**: Database Management Systems (DBMS)
- **Semester**: Capstone Project
- **Project Type**: Full-Stack Web Application (Node.js + MySQL + Vanilla JS)
- **Design Paradigm**: Glassmorphic, modern responsive dashboard layout

---

## 🚀 Key Functional Features
1. **Full-Stack REST Architecture**: Replaced the static mock frontend with a robust backend using Express.js routing and a `mysql2` connection pool.
2. **Relational MySQL Database**: Highly normalized (3NF) relational schema spanning 8 interconnected tables handling products, customers, suppliers, inventory, orders, items, agents, and payments.
3. **Advanced SQL Mechanics**: Implemented complex JOINs, aggregate logic, dynamic Views (`vw_LowStockProducts`, `vw_OrderSummary`), and Indexes for high-performance querying.
4. **Interactive POS Billing Terminal**: POS layout featuring live basket assembly, customer selection, automated tax/discount calculations, and seamless SQL Transactions to ensure order creation and inventory deduction occur atomically.
5. **Dynamic Dashboard Metrics**: Live visualization of total active products, critical low-stock count, active vendor list, and real-time revenue using `Promise.all` asynchronous network fetching.
6. **Relational CRUD Catalogs**: Complete add, edit, search, filter, and delete operations via direct HTTP Requests (`GET`, `POST`, `PUT`, `DELETE`) for:
   - Products
   - Suppliers
   - Customers
7. **Inventory Level Monitor**: Real-time stock adjustment handles, low-stock threshold alarms, and automated restocking replenishment APIs.

---

## 📁 File Structure
```text
FreshMart/
├── backend/
│   ├── .env                     # MySQL connection credentials
│   ├── db.js                    # MySQL2 Connection Pool setup
│   ├── package.json             # Node.js dependencies
│   ├── server.js                # Express app entry point & CORS configuration
│   └── routes/                  # API Controllers
│       ├── products.js
│       ├── customers.js
│       ├── suppliers.js
│       ├── orders.js
│       └── inventory.js
├── css/
│   └── style.css                # Glassmorphic layout design
├── js/
│   └── script.js                # Frontend API Fetch Engine
├── index.html                   # Login & academic portal
├── dashboard.html               # Store vitals summary
├── products.html                # CRUD catalog for items
├── inventory.html               # Stock adjustments & alerts
├── suppliers.html               # CRUD catalog for vendors
├── customers.html               # CRUD catalog for clients
├── orders.html                  # Transaction logs monitor
├── billing.html                 # POS terminal & receipts maker
├── freshmart.sql                # Complete DBMS creation script
├── README.md                    # Main readme document
├── FEATURES_DOCUMENT.md         # Detailed functional documentation
├── UI_DESIGN_DOCUMENT.md        # CSS styling guide & variables
└── PROJECT_REPORT.md            # Final Academic Report
```

---

## ⚡ How to Run

Since the application is a full-stack system, the database and the backend server must be running before the frontend can connect. Follow these exact steps:

### Step 1: Set up the MySQL Database
You can set up the database using **MySQL Workbench** or **Docker**.

**Option A: Using MySQL Workbench (Standard)**
1. Open MySQL Workbench and connect to your local MySQL server.
2. Open the `freshmart.sql` file provided in the root directory.
3. Click the **Execute (lightning bolt) icon** to run the entire script. This automatically creates the `FreshMart` database, configures all tables, and inserts the mock data.

**Option B: Using Docker (Advanced)**
1. Ensure your MySQL container is running (e.g., `docker run --name my-mysql-db -e MYSQL_ROOT_PASSWORD=secretpassword -p 3306:3306 -d mysql`).
2. Import the schema directly into the container by running this in your terminal:
   ```bash
   docker exec -i my-mysql-db mysql -uroot -psecretpassword < freshmart.sql
   ```

### Step 2: Configure the Environment Variables
Before starting the backend, it needs to know your database password.
1. Navigate to the `backend/` folder.
2. Open the `.env` file in a text editor.
3. Update `DB_PASS` to match your MySQL root password (if using the Docker command above, it would be `secretpassword`).
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=secretpassword
   DB_NAME=FreshMart
   PORT=3001
   ```
4. Save the file.

### Step 3: Install & Start the Node.js Backend
1. Open a terminal and navigate into the backend directory:
   ```bash
   cd "backend"
   ```
2. Install all necessary dependencies (`express`, `mysql2`, `dotenv`, `cors`, `nodemon`):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *(Alternatively, use `npm start`)*
4. You should see `FreshMart server running on port 3001` and `Connected to MySQL database` printed in the terminal. Keep this terminal open!

### Step 4: Launch the Frontend App
1. With the backend running, open your file explorer and navigate to the main `FreshMart` project folder.
2. Double-click the **`index.html`** file. It will open natively in your default web browser.
3. Log in using the default secure credentials:
   - **Operator ID / Username**: `admin`
   - **Security Password**: `admin123`
4. Use the application! Every product you add, stock you adjust, or order you checkout will now instantly update your MySQL database.

---

## 🖥️ Relational Database Concept
The system strictly adheres to 3NF standards across the following normalized schemas:
- `CATEGORY`
- `SUPPLIER`
- `PRODUCT`
- `CUSTOMER`
- `DELIVERY_AGENT`
- `ORDERS`
- `PAYMENT`
- `ORDER_ITEM`
