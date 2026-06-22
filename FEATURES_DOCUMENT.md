# FreshMart - FEATURES & WORKFLOWS DOCUMENTATION

This document provides a breakdown of all application features, technical architecture specifications, and workflow guides for academic review.

---

## 🔒 Technical Architecture & Compliance

| Requirement | Implementation Method | Status |
|---|---|---|
| **Relational Database** | Highly normalized MySQL database strictly enforcing schema relationships. | ✅ Implemented |
| **Backend Services** | Node.js with Express.js establishing a RESTful JSON API. | ✅ Implemented |
| **Frontend Integration** | Completely decoupled Vanilla JS frontend making asynchronous `fetch()` API requests. | ✅ Implemented |
| **Transaction Integrity** | Use of MySQL `START TRANSACTION`, `COMMIT`, and `ROLLBACK` for multi-table inserts. | ✅ Implemented |
| **No UI Frameworks** | Standard HTML5, CSS3 Grid/Flex layouts without React, Vue, or Tailwind. | ✅ Compliant |

### How Cross-Page State Persistence Works: REST API Architecture
FreshMart utilizes a modernized **stateless REST API architecture** to manage data across navigation:
1. Every time a user changes the database (e.g. registers a product, logs a transaction, or updates stock), the frontend fires an asynchronous HTTP Request (`POST`, `PUT`, `DELETE`) to the Node.js backend.
2. The Node server utilizes `mysql2` to securely parameterize the SQL statement and execute it on the central database.
3. Upon successfully writing, the backend responds with a JSON success packet. 
4. When moving to any new page, the `DOMContentLoaded` event triggers standard HTTP `GET` requests to retrieve fresh, up-to-date data from the backend. The frontend is entirely "dumb" and strictly mirrors the authoritative database state.

---

## 🛠️ Step-by-Step System Workflows

### 1. Catalog CRUD Operations
- **Path**: `products.html`, `suppliers.html`, `customers.html`
- **Action**: Registering, editing, or removing rows.
- **Workflow**:
  1. Click the **Register** button in the top right.
  2. Input details into the modal form elements. Click **Save Changes**.
  3. The frontend sends a `POST` request to `/api/products` (or relevant route).
  4. Upon `201 Created` response, the table automatically re-fetches the list via `GET`, appending the new row. A confirmation toast slides into view.
  5. Click the yellow edit icon next to any row. The registration modal opens pre-filled. Modify values and submit to perform a `PUT` request updating the SQL record.
  6. Click the red trashcan button next to a row. An overlay confirm prompt intercepts the action. Click okay to trigger a `DELETE` request dropping the record.

### 2. Inventory Stock Monitoring & Replenishment
- **Path**: `inventory.html`
- **Action**: Adjusting quantity, tracking alerts, and triggering restocking.
- **Workflow**:
  1. View the live table to check current quantities retrieved via `/api/inventory`.
  2. Use `-5`, `-1`, `+1`, and `+5` adjust buttons on any row. These fire `PUT` requests to `/api/inventory/:id/stock` specifically targeting stock updates.
  3. Dropping a product's level below its minimum safety limit triggers the SQL View `vw_LowStockProducts` to flag it. A yellow **Low Stock** warning badge is applied.
  4. Clicking **Run Automated Restock** calls the backend to query all low-stock items and iteratively bump their stock numbers via automated API pushes.

### 3. POS Terminal Checkout & Transaction Billing
- **Path**: `billing.html`
- **Action**: Selecting customer, composing basket, calculating pricing metrics, checking stock availability, generating custom printable invoice.
- **Workflow**:
  1. The page loads and fetches products and customers from the database.
  2. Search for a customer using their Email. If the email doesn't exist, the system will prompt you for their name and seamlessly auto-create the customer profile in the background.
  3. Click product cards in the left selection grid to add them to the checkout basket.
  4. Cart quantities can be adjusted inside the basket list (frontend only).
  5. The **Live Invoice Receipt** console dynamically updates to print an itemized print-ready text copy.
  6. Click **Checkout & Generate Invoice**. 
  7. The frontend sends a massive `POST /api/orders` payload including cart items, totals, and customer details. 
  8. **The Backend SQL Transaction Sequence:**
     - Inserts the primary record into `ORDERS`.
     - Maps the generated `Order_ID` and maps every cart item into `ORDER_ITEM`.
     - Maps the `Order_ID` to generate a `PAYMENT` receipt logging the total.
     - If any step fails, the entire transaction rolls back ensuring zero corrupted data.
  9. The frontend clears the cart and resets the interface.
