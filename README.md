# FreshMart - Smart Grocery Management Made Simple

**FreshMart** is a comprehensive, university-level Database Management Systems (DBMS) Course Project prototype built for 2nd-semester laboratory submissions. It provides a visual and functional representation of a relational grocery store management database using only standard, clean frontend technologies.

---

## 🎓 Academic Metadata
- **Subject**: Database Management Systems (DBMS)
- **Semester**: 2nd Semester
- **Project Type**: Frontend Prototype (Mock Relational DB Simulation)
- **Design Paradigm**: Glassmorphic, modern responsive dashboard layout

---

## 🚀 Key Functional Features
1. **Mock Security Authentication**: Standard Admin portal verification (`admin` / `admin123`).
2. **Dynamic Dashboard Metrics**: Displays calculated aggregation states (Total Products, Low Stock count, Revenue from orders, active vendors list) using mock SQL statements.
3. **Reactive SVG Analytics Graphics**: Live bar chart projecting month-on-month sales and circular gauge illustrating inventory health index.
4. **Relational CRUD Catalogs**: Complete add, edit, search, filter, and delete simulation for:
   - Products table
   - Supplier registry
   - Customer loyalty database
5. **Inventory Level Monitor**: Multi-scale stock adjustment handles, low stock alarms, and automated restocking replenishment runs.
6. **Point-of-Sale Billing Terminal**: POS layout featuring quick basket assembly, customer selection, automated calculations (GST, discounts), and text receipt generators.
7. **Simulated State Preservation**: Seamless state transmission across browser page navigations without using storage APIs (Local Storage, Session Storage, Cookies) by serializing DB context into URL query strings.

---

## 📁 File Structure
```text
FreshMart/
├── index.html                   # Login & academic portal
├── dashboard.html               # Store vitals summary
├── products.html                # CRUD catalog for items
├── inventory.html               # Stock adjustments & alerts
├── suppliers.html               # CRUD catalog for vendors
├── customers.html               # CRUD catalog for clients
├── orders.html                  # Transaction logs monitor
├── billing.html                 # POS terminal & receipts maker
├── css/
│   └── style.css                # Glassmorphic layout design
├── js/
│   └── script.js                # State management & SQL mock engine
├── README.md                    # Main readme document
├── FEATURES_DOCUMENT.md         # Detailed functional documentation
├── UI_DESIGN_DOCUMENT.md        # CSS styling guide & variables
└── PROJECT_REPORT_TEMPLATE.md   # Academic report documentation
```

---

## ⚡ How to Run
Since this is a strictly **frontend-only, zero-dependency** application, there is no need for local host setup, npm installs, or node services.

1. Navigate to the `FreshMart` folder.
2. Locate `index.html`.
3. Double-click to open `index.html` directly in any modern web browser (Chrome, Safari, Edge, Firefox).
4. Authenticate using credentials:
   - **Operator ID / Username**: `admin`
   - **Security Password**: `admin123`
5. Navigate through the sidebar menu items. All additions, deletions, stock edits, and checkouts will instantly update the interface.

---

## 🖥️ Relational Database Concept
The prototype represents a DBMS architecture mapping to the following relational schemas:

- `Product` ( **p_id** VARCHAR, name VARCHAR, category VARCHAR, price DECIMAL, stock INT, min_stock INT, *supplier_id* VARCHAR )
- `Supplier` ( **s_id** VARCHAR, name VARCHAR, contact_person VARCHAR, email VARCHAR, category VARCHAR )
- `Customer` ( **c_id** VARCHAR, name VARCHAR, phone VARCHAR, email VARCHAR, visits INT, total_spent DECIMAL )
- `Orders` ( **o_id** VARCHAR, customer_name VARCHAR, order_date DATE, total_price DECIMAL, qty INT, status VARCHAR, payment_status VARCHAR )
