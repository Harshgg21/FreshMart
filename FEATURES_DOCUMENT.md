# FreshMart - FEATURES & WORKFLOWS DOCUMENTATION

This document provides a breakdown of all simulated features, compliance statements regarding technical constraints, and workflow guides for academic review.

---

## 🔒 Constraint Compliance Checklist

| Required Constraint | Implementation Method | Compliance Status |
|---|---|---|
| **No Database Connections** | In-memory relational data structures seed database state on load. | ✅ Compliant |
| **No PHP / Backend Services** | Run entirely client-side using Vanilla JavaScript (ES6+). | ✅ Compliant |
| **No Local/Session Storage** | No web storage APIs used. | ✅ Compliant |
| **No Cookies** | Zero cookies used. | ✅ Compliant |
| **No Frameworks (React, etc.)** | Standard HTML5 template bindings and query selector interactions. | ✅ Compliant |
| **No Third-party styling libraries** | Custom vanilla CSS styling using grid/flex parameters. | ✅ Compliant |

### How Cross-Page State Persistence Works: URL Serialization
To maintain active database state (additions/removals/billing records) when clicking sidebar links without writing to local storage or cookies, FreshMart utilizes an **automated URL Query Parameter State Serializer**:
1. Every time a user changes the in-memory database (e.g. registers a product, logs a transaction, or updates stock), the central database state is converted to a JSON string.
2. The JSON string is serialized to a standard Base64 string using JavaScript's native binary encoding function: `btoa(unescape(encodeURIComponent(JSON.stringify(dbState))))`.
3. When any sidebar menu link or redirection anchor is clicked, the action is intercepted by JavaScript.
4. The target URL is modified to append the Base64 state string as a parameter: `target.html?db=...`.
5. Upon the target page's DOM loading, the script reads this query string, decodes it back to JSON, and overrides the default state object before rendering.

---

## 🛠️ Step-by-Step Simulated Workflows

### 1. Catalog CRUD Operations
- **Path**: `products.html`, `suppliers.html`, `customers.html`
- **Action**: Registering, editing, or removing rows.
- **Workflow**:
  1. Click the **Register** button in the top right.
  2. Input details into the modal form elements. Click **Save Changes**.
  3. The table immediately updates to append the new row, and a confirmation toast slides into view in the bottom right.
  4. Click the yellow edit icon next to any row. The registration modal opens pre-filled with the row's values. Modify values and submit to perform an in-memory SQL update query simulation.
  5. Click the red trashcan button next to a row. An overlay confirm prompt intercepts the action. Click okay to trigger deletion.

### 2. Inventory Stock Monitoring & replenishment
- **Path**: `inventory.html`
- **Action**: Adjusting quantity, tracking alerts, and triggering simulated reorder scripts.
- **Workflow**:
  1. View the live table to check current quantities and safety threshold warning badges.
  2. Use `-5`, `-1`, `+1`, and `+5` adjust buttons on any row to simulate stock transactions.
  3. Drop a product's level below its minimum safety limit. A yellow **Low Stock** warning badge automatically replaces the green **Optimal** badge, and a warning notification toast fires.
  4. Reduce a product's level to `0`. A red **Out of Stock** alarm badge appears.
  5. Click **Run Automated Restock** in the top right. A simulated trigger loop traverses the database, identifies low-stock items, adds a restock load (40 units) to each, and shows a summary toast.

### 3. POS Terminal Checkout & Transaction Billing
- **Path**: `billing.html`
- **Action**: Selecting customer, composing basket, calculating pricing metrics, checking stock availability, generating custom printable invoice.
- **Workflow**:
  1. Select a customer from the dropdown loyalty list.
  2. Click product cards in the left selection grid to add them to the checkout basket.
  3. Cart quantities can be adjusted inside the basket list.
  4. Type a discount percentage (e.g. `10` for 10% off) into the loyalty discount field. The subtotal, tax rate (8%), discount rate, and grand total will recalculate.
  5. The **Live Invoice Receipt** console dynamically updates to print an itemized print-ready text copy.
  6. Click **Checkout & Generate Invoice**. The system verifies stock limits. If stock is available, it decrements stock from the product catalog, updates the customer's loyalty transaction metric, writes a new record to the Orders list, and returns a checkout success toast.
