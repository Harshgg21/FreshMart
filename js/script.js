// FreshMart - Core Simulation Engine

// ============================================================
// THEME TOGGLE SYSTEM
// ============================================================
(function () {
    // Apply saved theme immediately to avoid flash
    const saved = localStorage.getItem('freshmart-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
})();

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('freshmart-theme', next);
    _syncThemeButton(next);
}

function _syncThemeButton(theme) {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    if (theme === 'dark') {
        btn.title = 'Switch to Light Mode';
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                 width="18" height="18">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>`;
    } else {
        btn.title = 'Switch to Dark Mode';
        btn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                 width="18" height="18">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
            </svg>`;
    }
}

// Sync button icon on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    _syncThemeButton(theme);
});

// 1. Initial State Definition (Seed Data)
const DEFAULT_STATE = {
    products: [
        { id: "PROD001", name: "Organic Honey", category: "Pantry", price: 12.50, stock: 45, minStock: 10, supplierId: "SUP001" },
        { id: "PROD002", name: "Fresh Strawberries", category: "Produce", price: 3.99, stock: 8, minStock: 15, supplierId: "SUP002" },
        { id: "PROD003", name: "Whole Wheat Bread", category: "Bakery", price: 2.49, stock: 20, minStock: 8, supplierId: "SUP003" },
        { id: "PROD004", name: "Greek Yogurt", category: "Dairy", price: 5.99, stock: 25, minStock: 10, supplierId: "SUP004" },
        { id: "PROD005", name: "Free Range Eggs (Dozen)", category: "Dairy", price: 4.50, stock: 35, minStock: 12, supplierId: "SUP001" },
        { id: "PROD006", name: "Salmon Fillet (1lb)", category: "Meat & Seafood", price: 15.99, stock: 5, minStock: 6, supplierId: "SUP005" },
        { id: "PROD007", name: "Brown Rice (5lb)", category: "Pantry", price: 8.99, stock: 50, minStock: 10, supplierId: "SUP003" },
        { id: "PROD008", name: "Organic Milk (Gallon)", category: "Dairy", price: 4.89, stock: 30, minStock: 8, supplierId: "SUP004" },
        { id: "PROD009", name: "Avocados (Bag)", category: "Produce", price: 4.99, stock: 3, minStock: 10, supplierId: "SUP002" },
        { id: "PROD010", name: "Fresh Spinach", category: "Produce", price: 2.99, stock: 18, minStock: 8, supplierId: "SUP002" }
    ],
    suppliers: [
        { id: "SUP001", name: "Green Valley Farms", contact: "Alice Johnson", email: "alice@greenvalley.com", category: "Dairy & Eggs" },
        { id: "SUP002", name: "Golden State Produce", contact: "Robert Lee", email: "robert@goldenstate.com", category: "Produce" },
        { id: "SUP003", name: "Sunrise Bakery & Grains", contact: "Sarah Miller", email: "sarah@sunrisebakery.com", category: "Bakery & Pantry" },
        { id: "SUP004", name: "Pure Dairy Distributors", contact: "David Smith", email: "david@puredairy.com", category: "Dairy" },
        { id: "SUP005", name: "Oceanic Seafoods", contact: "Marcus Vance", email: "marcus@oceanic.com", category: "Meat & Seafood" }
    ],
    customers: [
        { id: "CUST001", name: "John Doe", phone: "555-0199", email: "john.doe@example.com", visits: 12, totalSpent: 284.50 },
        { id: "CUST002", name: "Jane Smith", phone: "555-0142", email: "jane.smith@example.com", visits: 8, totalSpent: 195.20 },
        { id: "CUST003", name: "Bob Johnson", phone: "555-0188", email: "bob.j@example.com", visits: 24, totalSpent: 620.45 },
        { id: "CUST004", name: "Alice Brown", phone: "555-0155", email: "alice.b@example.com", visits: 4, totalSpent: 72.30 },
        { id: "CUST005", name: "Charlie Davis", phone: "555-0177", email: "charlie.d@example.com", visits: 15, totalSpent: 340.10 }
    ],
    orders: [
        { id: "ORD001", customerName: "John Doe", date: "2026-06-18", total: 45.97, itemsCount: 4, status: "Delivered", paymentStatus: "Paid" },
        { id: "ORD002", customerName: "Bob Johnson", date: "2026-06-19", total: 112.50, itemsCount: 8, status: "Shipped", paymentStatus: "Paid" },
        { id: "ORD003", customerName: "Jane Smith", date: "2026-06-20", total: 24.95, itemsCount: 3, status: "Pending", paymentStatus: "Unpaid" },
        { id: "ORD004", customerName: "Charlie Davis", date: "2026-06-20", total: 89.20, itemsCount: 6, status: "Delivered", paymentStatus: "Paid" },
        { id: "ORD005", customerName: "Alice Brown", date: "2026-06-20", total: 15.99, itemsCount: 1, status: "Pending", paymentStatus: "Paid" }
    ],
    salesHistory: [
        { month: "Jan", sales: 12000 },
        { month: "Feb", sales: 15000 },
        { month: "Mar", sales: 18000 },
        { month: "Apr", sales: 14000 },
        { month: "May", sales: 21000 },
        { month: "Jun", sales: 25000 }
    ]
};

// Global DB State
let dbState = JSON.parse(JSON.stringify(DEFAULT_STATE));

// 2. URL State Preservation Logic
function getURLState() {
    const params = new URLSearchParams(window.location.search);
    const dbParam = params.get('db');
    if (dbParam) {
        try {
            const decoded = decodeURIComponent(escape(atob(dbParam)));
            return JSON.parse(decoded);
        } catch (e) {
            console.error("Failed to decode db state from URL", e);
        }
    }
    return null;
}

function getUrlWithState(targetUrl) {
    const stateStr = JSON.stringify(dbState);
    const encoded = btoa(unescape(encodeURIComponent(stateStr)));
    const url = new URL(targetUrl, window.location.href);
    url.searchParams.set('db', encoded);
    return url.toString();
}

function initNavLinks() {
    document.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html') && !href.startsWith('http') && href !== 'index.html') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = getUrlWithState(href);
            });
        }
    });
}

function triggerNavigation(targetUrl) {
    window.location.href = getUrlWithState(targetUrl);
}

// 3. UI Helpers: Notification & Sidebar Toggle & System Clock
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    `;
    if (type === 'danger') {
        icon = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        `;
    } else if (type === 'warning') {
        icon = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        `;
    }
    
    toast.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Animate slide-in
    setTimeout(() => {
        toast.classList.add('active');
    }, 10);
    
    // Slide-out and remove
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

function initClock() {
    const clockEl = document.getElementById('system-clock');
    if (!clockEl) return;
    
    const updateTime = () => {
        const now = new Date();
        const hrs = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        const secs = String(now.getSeconds()).padStart(2, '0');
        clockEl.textContent = `${hrs}:${mins}:${secs}`;
    };
    
    updateTime();
    setInterval(updateTime, 1000);
}

function initSidebarToggle() {
    const toggleBtn = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
        
        // Close sidebar if user clicks outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== toggleBtn) {
                sidebar.classList.remove('active');
            }
        });
    }
}

// 4. Modal Dialogs Helper
function initModals() {
    document.querySelectorAll('[data-modal-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            if (modal) modal.classList.add('active');
        });
    });
    
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) modal.classList.remove('active');
        });
    });
    
    // Close modal when clicking on overlay
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('active');
}

// 5. Page Rendering & Logic Router
document.addEventListener('DOMContentLoaded', () => {
    const urlState = getURLState();
    if (urlState) {
        dbState = urlState;
    }
    
    initNavLinks();
    initClock();
    initSidebarToggle();
    initModals();
    
    // Route page initialization based on URL name
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    
    if (page === 'dashboard.html') {
        renderDashboard();
    } else if (page === 'products.html') {
        renderProducts();
    } else if (page === 'inventory.html') {
        renderInventory();
    } else if (page === 'suppliers.html') {
        renderSuppliers();
    } else if (page === 'customers.html') {
        renderCustomers();
    } else if (page === 'orders.html') {
        renderOrders();
    } else if (page === 'billing.html') {
        renderBilling();
    } else if (page === 'index.html' || page === '') {
        initLogin();
    }
});

// ==========================================
// MOCK LOGIN PAGE LOGIC
// ==========================================
function initLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        
        // Mock simple validation
        if (username.toLowerCase() === 'admin' && password === 'admin123') {
            showToast("Login successful! Redirecting...");
            setTimeout(() => {
                triggerNavigation('dashboard.html');
            }, 800);
        } else {
            showToast("Invalid credentials. Try admin / admin123", "danger");
        }
    });
}

// ==========================================
// DASHBOARD VIEW RENDERING
// ==========================================
function renderDashboard() {
    // Math & Metrics
    const totalProducts = dbState.products.length;
    const lowStockCount = dbState.products.filter(p => p.stock <= p.minStock).length;
    const activeSuppliers = dbState.suppliers.length;
    
    const paidOrders = dbState.orders.filter(o => o.paymentStatus === 'Paid');
    const totalSales = paidOrders.reduce((sum, o) => sum + o.total, 0);
    
    // Update metric DOM elements
    document.getElementById('metric-total-products').textContent = totalProducts;
    document.getElementById('metric-low-stock').textContent = lowStockCount;
    document.getElementById('metric-active-suppliers').textContent = activeSuppliers;
    document.getElementById('metric-total-sales').textContent = `₹${totalSales.toFixed(2)}`;
    
    // Draw Low Stock Alert rows
    const lowStockTable = document.getElementById('dashboard-low-stock-body');
    if (lowStockTable) {
        const lowStockItems = dbState.products.filter(p => p.stock <= p.minStock);
        if (lowStockItems.length === 0) {
            lowStockTable.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-secondary);">No low stock items. All inventory levels optimal!</td></tr>`;
        } else {
            lowStockTable.innerHTML = lowStockItems.map(p => {
                const badgeClass = p.stock === 0 ? 'danger' : 'warning';
                const statusText = p.stock === 0 ? 'Out of Stock' : 'Low Stock';
                return `
                    <tr>
                        <td><strong>${p.name}</strong></td>
                        <td>${p.category}</td>
                        <td style="color: var(--danger); font-weight: 600;">${p.stock} units</td>
                        <td><span class="badge ${badgeClass}">${statusText}</span></td>
                    </tr>
                `;
            }).join('');
        }
    }
    
    // Draw Recent Orders
    const recentOrdersTable = document.getElementById('dashboard-recent-orders-body');
    if (recentOrdersTable) {
        const sortedOrders = [...dbState.orders].reverse().slice(0, 5);
        recentOrdersTable.innerHTML = sortedOrders.map(o => {
            const statusClass = o.status === 'Delivered' ? 'success' : o.status === 'Shipped' ? 'info' : 'warning';
            const payClass = o.paymentStatus === 'Paid' ? 'success' : 'danger';
            return `
                <tr>
                    <td><code>${o.id}</code></td>
                    <td>${o.customerName}</td>
                    <td>₹${o.total.toFixed(2)}</td>
                    <td><span class="badge ${statusClass}">${o.status}</span></td>
                    <td><span class="badge ${payClass}">${o.paymentStatus}</span></td>
                </tr>
            `;
        }).join('');
    }
    
    // Render SVG Bar Chart for Sales History
    const barChartContainer = document.getElementById('sales-bar-chart');
    if (barChartContainer) {
        const maxSales = Math.max(...dbState.salesHistory.map(s => s.sales));
        barChartContainer.innerHTML = dbState.salesHistory.map(s => {
            const heightPercent = (s.sales / maxSales) * 80 + 10; // offset slightly
            return `
                <div class="chart-bar-wrapper">
                    <div class="chart-bar" style="height: ${heightPercent}%;">
                        <div class="chart-value">₹${s.sales}</div>
                    </div>
                    <div class="chart-label">${s.month}</div>
                </div>
            `;
        }).join('');
    }
    
    // Render SVG Circle Donut Chart for Stock Health Ratio
    const donutCircle = document.getElementById('donut-circle-progress');
    const donutPercentage = document.getElementById('donut-percentage');
    if (donutCircle && donutPercentage) {
        const healthyProducts = totalProducts - lowStockCount;
        const healthPercent = totalProducts > 0 ? Math.round((healthyProducts / totalProducts) * 100) : 100;
        
        donutPercentage.textContent = `${healthPercent}%`;
        
        // SVG dash array calculation (radius=40, circumference = 2 * pi * r = ~251.2)
        const circumference = 251.2;
        const strokeDashoffset = circumference - (healthPercent / 100) * circumference;
        donutCircle.style.strokeDasharray = `${circumference}`;
        donutCircle.style.strokeDashoffset = `${strokeDashoffset}`;
        
        if (healthPercent < 50) {
            donutCircle.style.stroke = 'var(--danger)';
        } else if (healthPercent < 80) {
            donutCircle.style.stroke = 'var(--warning)';
        } else {
            donutCircle.style.stroke = 'var(--primary)';
        }
    }
}

// ==========================================
// PRODUCTS PAGE CRUD RENDERING
// ==========================================
let editingProductId = null;

function renderProducts() {
    const searchInput = document.getElementById('product-search');
    const categorySelect = document.getElementById('product-category-filter');
    const tableBody = document.getElementById('products-table-body');
    const supplierDropdown = document.getElementById('prod-supplier');
    
    if (!tableBody) return;
    
    // Pre-populate supplier options in add/edit form dropdown
    if (supplierDropdown) {
        supplierDropdown.innerHTML = `<option value="">Select Supplier</option>` + 
            dbState.suppliers.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    }
    
    const filterAndRender = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const catFilter = categorySelect ? categorySelect.value : '';
        
        const filtered = dbState.products.filter(p => {
            const matchesQuery = p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query);
            const matchesCat = catFilter === '' || p.category === catFilter;
            return matchesQuery && matchesCat;
        });
        
        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">No products match your search.</td></tr>`;
            return;
        }
        
        tableBody.innerHTML = filtered.map(p => {
            const supplier = dbState.suppliers.find(s => s.id === p.supplierId);
            const supplierName = supplier ? supplier.name : 'Unknown';
            const stockBadge = p.stock === 0 
                ? `<span class="badge danger">Out of Stock (0)</span>` 
                : p.stock <= p.minStock 
                    ? `<span class="badge warning">Low Stock (${p.stock})</span>` 
                    : `<span class="badge success">In Stock (${p.stock})</span>`;
                    
            return `
                <tr>
                    <td><code>${p.id}</code></td>
                    <td><strong>${p.name}</strong></td>
                    <td><span class="badge info">${p.category}</span></td>
                    <td style="font-weight: 600;">₹${p.price.toFixed(2)}</td>
                    <td>${stockBadge}</td>
                    <td>${supplierName}</td>
                    <td>
                        <div style="display: flex; gap: 8px;">
                            <button class="icon-btn edit" onclick="triggerEditProduct('${p.id}')" title="Edit Product">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </button>
                            <button class="icon-btn delete" onclick="triggerDeleteProduct('${p.id}')" title="Delete Product">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    };
    
    // Bind search and filter events
    if (searchInput) searchInput.addEventListener('input', filterAndRender);
    if (categorySelect) categorySelect.addEventListener('change', filterAndRender);
    
    // Product Add/Edit Form submit logic
    const form = document.getElementById('product-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('prod-name').value.trim();
            const category = document.getElementById('prod-category').value;
            const price = parseFloat(document.getElementById('prod-price').value);
            const stock = parseInt(document.getElementById('prod-stock').value);
            const minStock = parseInt(document.getElementById('prod-min-stock').value);
            const supplierId = document.getElementById('prod-supplier').value;
            
            if (editingProductId) {
                // Update product in array
                const index = dbState.products.findIndex(p => p.id === editingProductId);
                if (index !== -1) {
                    dbState.products[index] = {
                        ...dbState.products[index],
                        name, category, price, stock, minStock, supplierId
                    };
                    showToast(`Product ${editingProductId} updated successfully!`);
                }
            } else {
                // Create new product
                const nextNum = String(dbState.products.length + 1).padStart(3, '0');
                const newId = `PROD${nextNum}`;
                dbState.products.push({
                    id: newId, name, category, price, stock, minStock, supplierId
                });
                showToast(`Product ${newId} created successfully!`);
            }
            
            closeModal('product-modal');
            form.reset();
            editingProductId = null;
            filterAndRender();
        });
    }
    
    // Trigger first render
    filterAndRender();
}

// Global scope window methods for listing actions
window.triggerEditProduct = function(productId) {
    const prod = dbState.products.find(p => p.id === productId);
    if (!prod) return;
    
    editingProductId = productId;
    document.getElementById('modal-title-text').textContent = 'Edit Product Details';
    document.getElementById('prod-name').value = prod.name;
    document.getElementById('prod-category').value = prod.category;
    document.getElementById('prod-price').value = prod.price;
    document.getElementById('prod-stock').value = prod.stock;
    document.getElementById('prod-min-stock').value = prod.minStock;
    document.getElementById('prod-supplier').value = prod.supplierId;
    
    openModal('product-modal');
};

window.triggerDeleteProduct = function(productId) {
    if (confirm(`Are you sure you want to delete Product ID: ${productId}?`)) {
        dbState.products = dbState.products.filter(p => p.id !== productId);
        showToast(`Product ${productId} deleted successfully.`, "warning");
        renderProducts();
    }
};

window.triggerAddProduct = function() {
    editingProductId = null;
    document.getElementById('modal-title-text').textContent = 'Register New Product';
    const form = document.getElementById('product-form');
    if (form) form.reset();
    openModal('product-modal');
};

// ==========================================
// INVENTORY LEVEL MONITORING LOGIC
// ==========================================
function renderInventory() {
    const tableBody = document.getElementById('inventory-table-body');
    const searchInput = document.getElementById('inventory-search');
    const statusFilter = document.getElementById('inventory-status-filter');
    
    if (!tableBody) return;
    
    const filterAndRender = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const filterVal = statusFilter ? statusFilter.value : 'all'; // all, low, normal, out
        
        const filtered = dbState.products.filter(p => {
            const matchesQuery = p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query);
            
            let matchesStatus = true;
            if (filterVal === 'low') {
                matchesStatus = p.stock > 0 && p.stock <= p.minStock;
            } else if (filterVal === 'out') {
                matchesStatus = p.stock === 0;
            } else if (filterVal === 'normal') {
                matchesStatus = p.stock > p.minStock;
            }
            return matchesQuery && matchesStatus;
        });
        
        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No stock items matching rules.</td></tr>`;
            return;
        }
        
        tableBody.innerHTML = filtered.map(p => {
            const statusClass = p.stock === 0 ? 'danger' : p.stock <= p.minStock ? 'warning' : 'success';
            const statusText = p.stock === 0 ? 'Out of Stock' : p.stock <= p.minStock ? 'Low Stock' : 'Optimal';
            return `
                <tr>
                    <td><code>${p.id}</code></td>
                    <td><strong>${p.name}</strong></td>
                    <td style="font-weight: 500;">${p.stock} units</td>
                    <td>${p.minStock} units</td>
                    <td><span class="badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <button class="icon-btn" onclick="adjustStock('${p.id}', -5)" title="Remove 5 units">
                                -5
                            </button>
                            <button class="icon-btn" onclick="adjustStock('${p.id}', -1)" title="Remove 1 unit">
                                -1
                            </button>
                            <button class="icon-btn" onclick="adjustStock('${p.id}', 1)" title="Add 1 unit">
                                +1
                            </button>
                            <button class="icon-btn" onclick="adjustStock('${p.id}', 5)" title="Add 5 units">
                                +5
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    };
    
    if (searchInput) searchInput.addEventListener('input', filterAndRender);
    if (statusFilter) statusFilter.addEventListener('change', filterAndRender);
    
    filterAndRender();
}

window.adjustStock = function(productId, amount) {
    const prod = dbState.products.find(p => p.id === productId);
    if (!prod) return;
    
    const originalStock = prod.stock;
    prod.stock = Math.max(0, prod.stock + amount);
    
    if (prod.stock === 0 && originalStock > 0) {
        showToast(`Warning: Product ${prod.name} has run out of stock!`, "danger");
    } else if (prod.stock <= prod.minStock && originalStock > prod.minStock) {
        showToast(`Alert: Product ${prod.name} dropped below minimum threshold.`, "warning");
    } else {
        showToast(`Stock updated: ${prod.stock} units.`);
    }
    
    renderInventory();
};

window.triggerAutoReorder = function() {
    let reorderCount = 0;
    dbState.products.forEach(p => {
        if (p.stock <= p.minStock) {
            p.stock = p.minStock + 40; // Restock to comfortable level
            reorderCount++;
        }
    });
    
    if (reorderCount > 0) {
        showToast(`Auto-reorder generated for ${reorderCount} low-stock products. Stock replenished!`, "success");
        renderInventory();
    } else {
        showToast("All items have sufficient stock. Auto-reorder not required.", "info");
    }
};

// ==========================================
// SUPPLIERS PAGE CRUD RENDERING
// ==========================================
let editingSupplierId = null;

function renderSuppliers() {
    const tableBody = document.getElementById('suppliers-table-body');
    const searchInput = document.getElementById('supplier-search');
    
    if (!tableBody) return;
    
    const filterAndRender = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        
        const filtered = dbState.suppliers.filter(s => {
            return s.name.toLowerCase().includes(query) || s.id.toLowerCase().includes(query) || s.contact.toLowerCase().includes(query);
        });
        
        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">No suppliers found.</td></tr>`;
            return;
        }
        
        tableBody.innerHTML = filtered.map(s => {
            const count = dbState.products.filter(p => p.supplierId === s.id).length;
            return `
                <tr>
                    <td><code>${s.id}</code></td>
                    <td><strong>${s.name}</strong></td>
                    <td>${s.contact}</td>
                    <td>${s.email}</td>
                    <td><span class="badge info">${count} Products</span></td>
                    <td>
                        <div style="display: flex; gap: 8px;">
                            <button class="icon-btn edit" onclick="triggerEditSupplier('${s.id}')" title="Edit Supplier">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </button>
                            <button class="icon-btn delete" onclick="triggerDeleteSupplier('${s.id}')" title="Delete Supplier">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    };
    
    if (searchInput) searchInput.addEventListener('input', filterAndRender);
    
    const form = document.getElementById('supplier-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sup-name').value.trim();
            const contact = document.getElementById('sup-contact').value.trim();
            const email = document.getElementById('sup-email').value.trim();
            const category = document.getElementById('sup-category').value.trim();
            
            if (editingSupplierId) {
                const index = dbState.suppliers.findIndex(s => s.id === editingSupplierId);
                if (index !== -1) {
                    dbState.suppliers[index] = {
                        ...dbState.suppliers[index],
                        name, contact, email, category
                    };
                    showToast(`Supplier ${editingSupplierId} updated!`);
                }
            } else {
                const nextNum = String(dbState.suppliers.length + 1).padStart(3, '0');
                const newId = `SUP${nextNum}`;
                dbState.suppliers.push({
                    id: newId, name, contact, email, category
                });
                showToast(`Supplier ${newId} registered!`);
            }
            
            closeModal('supplier-modal');
            form.reset();
            editingSupplierId = null;
            filterAndRender();
        });
    }
    
    filterAndRender();
}

window.triggerEditSupplier = function(supId) {
    const s = dbState.suppliers.find(sup => sup.id === supId);
    if (!s) return;
    
    editingSupplierId = supId;
    document.getElementById('supplier-modal-title').textContent = 'Edit Supplier Info';
    document.getElementById('sup-name').value = s.name;
    document.getElementById('sup-contact').value = s.contact;
    document.getElementById('sup-email').value = s.email;
    document.getElementById('sup-category').value = s.category || '';
    
    openModal('supplier-modal');
};

window.triggerDeleteSupplier = function(supId) {
    if (confirm(`Delete supplier ${supId}? Products mapped to this supplier will be orphaned.`)) {
        dbState.suppliers = dbState.suppliers.filter(s => s.id !== supId);
        showToast(`Supplier ${supId} deleted.`, "warning");
        renderSuppliers();
    }
};

window.triggerAddSupplier = function() {
    editingSupplierId = null;
    document.getElementById('supplier-modal-title').textContent = 'Register New Supplier';
    const form = document.getElementById('supplier-form');
    if (form) form.reset();
    openModal('supplier-modal');
};

// ==========================================
// CUSTOMERS PAGE CRUD RENDERING
// ==========================================
let editingCustomerId = null;

function renderCustomers() {
    const tableBody = document.getElementById('customers-table-body');
    const searchInput = document.getElementById('customer-search');
    
    if (!tableBody) return;
    
    const filterAndRender = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        
        const filtered = dbState.customers.filter(c => {
            return c.name.toLowerCase().includes(query) || c.id.toLowerCase().includes(query) || c.phone.includes(query);
        });
        
        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No customers found.</td></tr>`;
            return;
        }
        
        tableBody.innerHTML = filtered.map(c => {
            return `
                <tr>
                    <td><code>${c.id}</code></td>
                    <td><strong>${c.name}</strong></td>
                    <td>${c.phone}</td>
                    <td>${c.email}</td>
                    <td>${c.visits} visits</td>
                    <td style="font-weight: 600; color: var(--primary);">₹${c.totalSpent.toFixed(2)}</td>
                    <td>
                        <div style="display: flex; gap: 8px;">
                            <button class="icon-btn edit" onclick="triggerEditCustomer('${c.id}')" title="Edit Info">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </button>
                            <button class="icon-btn delete" onclick="triggerDeleteCustomer('${c.id}')" title="Delete Profile">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    };
    
    if (searchInput) searchInput.addEventListener('input', filterAndRender);
    
    const form = document.getElementById('customer-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cust-name').value.trim();
            const phone = document.getElementById('cust-phone').value.trim();
            const email = document.getElementById('cust-email').value.trim();
            
            if (editingCustomerId) {
                const index = dbState.customers.findIndex(c => c.id === editingCustomerId);
                if (index !== -1) {
                    dbState.customers[index] = {
                        ...dbState.customers[index],
                        name, phone, email
                    };
                    showToast(`Customer Profile ${editingCustomerId} updated!`);
                }
            } else {
                const nextNum = String(dbState.customers.length + 1).padStart(3, '0');
                const newId = `CUST${nextNum}`;
                dbState.customers.push({
                    id: newId, name, phone, email, visits: 0, totalSpent: 0.0
                });
                showToast(`New Customer ${newId} registered successfully!`);
            }
            
            closeModal('customer-modal');
            form.reset();
            editingCustomerId = null;
            filterAndRender();
        });
    }
    
    filterAndRender();
}

window.triggerEditCustomer = function(custId) {
    const c = dbState.customers.find(cust => cust.id === custId);
    if (!c) return;
    
    editingCustomerId = custId;
    document.getElementById('customer-modal-title').textContent = 'Edit Customer Profile';
    document.getElementById('cust-name').value = c.name;
    document.getElementById('cust-phone').value = c.phone;
    document.getElementById('cust-email').value = c.email;
    
    openModal('customer-modal');
};

window.triggerDeleteCustomer = function(custId) {
    if (confirm(`Delete customer ${custId}?`)) {
        dbState.customers = dbState.customers.filter(c => c.id !== custId);
        showToast(`Customer ${custId} profile deleted.`, "warning");
        renderCustomers();
    }
};

window.triggerAddCustomer = function() {
    editingCustomerId = null;
    document.getElementById('customer-modal-title').textContent = 'Register New Customer';
    const form = document.getElementById('customer-form');
    if (form) form.reset();
    openModal('customer-modal');
};

// ==========================================
// ORDERS / TRANSACTIONS MONITORING
// ==========================================
function renderOrders() {
    const tableBody = document.getElementById('orders-table-body');
    const searchInput = document.getElementById('order-search');
    const statusFilter = document.getElementById('order-status-filter');
    
    if (!tableBody) return;
    
    const filterAndRender = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const filterVal = statusFilter ? statusFilter.value : 'all';
        
        const filtered = dbState.orders.filter(o => {
            const matchesQuery = o.customerName.toLowerCase().includes(query) || o.id.toLowerCase().includes(query);
            const matchesStatus = filterVal === 'all' || o.status === filterVal;
            return matchesQuery && matchesStatus;
        });
        
        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">No transactions matches this query.</td></tr>`;
            return;
        }
        
        tableBody.innerHTML = filtered.map(o => {
            const statusClass = o.status === 'Delivered' ? 'success' : o.status === 'Shipped' ? 'info' : o.status === 'Cancelled' ? 'danger' : 'warning';
            const payClass = o.paymentStatus === 'Paid' ? 'success' : 'danger';
            
            return `
                <tr>
                    <td><code>${o.id}</code></td>
                    <td>${o.date}</td>
                    <td><strong>${o.customerName}</strong></td>
                    <td>${o.itemsCount} items</td>
                    <td style="font-weight:600;">₹${o.total.toFixed(2)}</td>
                    <td>
                        <select class="form-control btn-sm" style="width: auto; padding: 4px 24px 4px 10px;" onchange="updateOrderStatus('${o.id}', this.value)">
                            <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                            <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </td>
                    <td>
                        <button class="badge ${payClass}" onclick="toggleOrderPayment('${o.id}')" title="Click to toggle payment state">
                            ${o.paymentStatus}
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    };
    
    if (searchInput) searchInput.addEventListener('input', filterAndRender);
    if (statusFilter) statusFilter.addEventListener('change', filterAndRender);
    
    filterAndRender();
}

window.updateOrderStatus = function(orderId, nextStatus) {
    const order = dbState.orders.find(o => o.id === orderId);
    if (order) {
        order.status = nextStatus;
        showToast(`Order ${orderId} marked as ${nextStatus}!`);
        renderOrders();
    }
};

window.toggleOrderPayment = function(orderId) {
    const order = dbState.orders.find(o => o.id === orderId);
    if (order) {
        const nextState = order.paymentStatus === 'Paid' ? 'Unpaid' : 'Paid';
        order.paymentStatus = nextState;
        showToast(`Payment of ${orderId} marked as ${nextState}.`);
        renderOrders();
    }
};

// ==========================================
// INTERACTIVE POINT-OF-SALE (POS) BILLING
// ==========================================
let checkoutCart = [];

function renderBilling() {
    const pGrid = document.getElementById('billing-products');
    const customerSelect = document.getElementById('bill-customer');
    const cartTable = document.getElementById('cart-table-body');
    const receiptPreview = document.getElementById('receipt-preview-content');
    
    if (!pGrid) return;
    
    // Populate customer dropdown list
    if (customerSelect) {
        customerSelect.innerHTML = `<option value="">Walk-in Customer</option>` + 
            dbState.customers.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }
    
    // Draw product item grid
    const drawProductsGrid = () => {
        pGrid.innerHTML = dbState.products.map(p => {
            const outStr = p.stock === 0 ? 'out-of-stock' : '';
            return `
                <div class="billing-product-card ${outStr}" onclick="addToCart('${p.id}')">
                    <div>
                        <div class="billing-product-name">${p.name}</div>
                        <div class="billing-product-cat">${p.category}</div>
                    </div>
                    <div class="billing-product-footer">
                        <div class="billing-product-price">₹${p.price.toFixed(2)}</div>
                        <div class="billing-product-stock">${p.stock} left</div>
                    </div>
                </div>
            `;
        }).join('');
    };
    
    window.addToCart = function(productId) {
        const prod = dbState.products.find(p => p.id === productId);
        if (!prod || prod.stock <= 0) {
            showToast("Product is currently out of stock!", "danger");
            return;
        }
        
        const existing = checkoutCart.find(item => item.id === productId);
        if (existing) {
            if (existing.qty >= prod.stock) {
                showToast(`Cannot add more than ${prod.stock} available units.`, "warning");
                return;
            }
            existing.qty++;
        } else {
            checkoutCart.push({
                id: prod.id,
                name: prod.name,
                price: prod.price,
                qty: 1,
                maxStock: prod.stock
            });
        }
        
        showToast(`Added ${prod.name} to checkout basket.`);
        updateCartUI();
    };
    
    window.adjustCartQty = function(productId, delta) {
        const idx = checkoutCart.findIndex(item => item.id === productId);
        if (idx === -1) return;
        
        const item = checkoutCart[idx];
        const newQty = item.qty + delta;
        
        if (newQty <= 0) {
            checkoutCart.splice(idx, 1);
            showToast("Item removed from basket.");
        } else if (newQty > item.maxStock) {
            showToast(`Cannot exceed ${item.maxStock} units of available stock.`, "warning");
        } else {
            item.qty = newQty;
        }
        
        updateCartUI();
    };
    
    window.removeFromCart = function(productId) {
        checkoutCart = checkoutCart.filter(item => item.id !== productId);
        showToast("Item removed.");
        updateCartUI();
    };
    
    const updateCartUI = () => {
        if (!cartTable) return;
        
        if (checkoutCart.length === 0) {
            cartTable.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 30px 0;">Cart is empty. Click products on the left to add them.</td></tr>`;
            document.getElementById('bill-subtotal').textContent = '₹0.00';
            document.getElementById('bill-tax').textContent = '₹0.00';
            document.getElementById('bill-total').textContent = '₹0.00';
            if (receiptPreview) receiptPreview.innerHTML = `<div style="text-align:center; padding-top:40px; color:var(--text-secondary);">Select products to compose a simulated receipt.</div>`;
            return;
        }
        
        // Render Cart items list
        cartTable.innerHTML = checkoutCart.map(item => {
            const rowTotal = item.price * item.qty;
            return `
                <tr>
                    <td><strong>${item.name}</strong></td>
                    <td>₹${item.price.toFixed(2)}</td>
                    <td>
                        <div style="display:flex; align-items:center; gap:8px;">
                            <button class="icon-btn btn-sm" style="width:24px; height:24px;" onclick="adjustCartQty('${item.id}', -1)">-</button>
                            <span><strong>${item.qty}</strong></span>
                            <button class="icon-btn btn-sm" style="width:24px; height:24px;" onclick="adjustCartQty('${item.id}', 1)">+</button>
                        </div>
                    </td>
                    <td>₹${rowTotal.toFixed(2)}</td>
                    <td>
                        <button class="icon-btn delete" onclick="removeFromCart('${item.id}')" style="width:28px; height:28px;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7" />
                            </svg>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
        
        // Financial calculations
        const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const discountPercent = parseFloat(document.getElementById('bill-discount').value) || 0;
        const discountAmt = subtotal * (discountPercent / 100);
        
        const taxableAmount = subtotal - discountAmt;
        const taxRate = 0.08; // 8% standard GST/sales tax
        const taxAmt = taxableAmount * taxRate;
        const grandTotal = taxableAmount + taxAmt;
        
        document.getElementById('bill-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
        document.getElementById('bill-tax').textContent = `₹${taxAmt.toFixed(2)}`;
        document.getElementById('bill-total').textContent = `₹${grandTotal.toFixed(2)}`;
        
        // Generate live invoice receipt text preview
        const cId = customerSelect ? customerSelect.value : '';
        const custObj = dbState.customers.find(c => c.id === cId);
        const custName = custObj ? custObj.name : 'Walk-in Customer';
        
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().split(' ')[0];
        
        let receiptText = `
<div class="receipt-header">
    <div class="receipt-title">FRESHMART GROCERS</div>
    <div>Smart Grocery Management Made Simple</div>
    <div>2nd Semester DBMS Prototype Terminal</div>
</div>
<div class="receipt-divider"></div>
<div class="receipt-row"><span>Bill No: TXN-${now.getTime().toString().slice(-6)}</span> <span>Date: ${dateStr}</span></div>
<div class="receipt-row"><span>Operator: Admin</span> <span>Time: ${timeStr}</span></div>
<div class="receipt-row"><span>Customer: ${custName}</span></div>
<div class="receipt-divider"></div>
<div class="receipt-row" style="font-weight:bold;">
    <span style="width: 50%;">ITEM</span>
    <span style="width: 15%; text-align:right;">QTY</span>
    <span style="width: 15%; text-align:right;">RATE</span>
    <span style="width: 20%; text-align:right;">TOTAL</span>
</div>
<div class="receipt-divider"></div>
`;

        checkoutCart.forEach(item => {
            receiptText += `
<div class="receipt-row">
    <span style="width: 50%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.name}</span>
    <span style="width: 15%; text-align:right;">x${item.qty}</span>
    <span style="width: 15%; text-align:right;">${item.price.toFixed(2)}</span>
    <span style="width: 20%; text-align:right;">${(item.price * item.qty).toFixed(2)}</span>
</div>`;
        });
        
        receiptText += `
<div class="receipt-divider"></div>
<div class="receipt-row"><span>Subtotal:</span> <span>₹${subtotal.toFixed(2)}</span></div>
<div class="receipt-row"><span>Discount (${discountPercent}%):</span> <span>-₹${discountAmt.toFixed(2)}</span></div>
<div class="receipt-row"><span>GST/Sales Tax (8%):</span> <span>₹${taxAmt.toFixed(2)}</span></div>
<div class="receipt-divider"></div>
<div class="receipt-row" style="font-weight:bold; font-size:1.0rem; color:var(--primary);">
    <span>GRAND TOTAL:</span> <span>₹${grandTotal.toFixed(2)}</span>
</div>
<div class="receipt-divider"></div>
<div style="text-align:center; font-style:italic; margin-top:10px;">
    Thank you for shopping at FreshMart!
    DBMS Transaction Simulation Complete
</div>
`;
        if (receiptPreview) {
            receiptPreview.innerHTML = receiptText;
        }
    };
    
    // Bind discount change listener
    const discInput = document.getElementById('bill-discount');
    if (discInput) {
        discInput.addEventListener('input', updateCartUI);
    }
    
    // Bind Customer dropdown change
    if (customerSelect) {
        customerSelect.addEventListener('change', updateCartUI);
    }
    
    // Complete Checkout Action
    window.processCheckout = function() {
        if (checkoutCart.length === 0) {
            showToast("No items in basket to checkout.", "warning");
            return;
        }
        
        // 1. Verify and deduct stock
        for (const item of checkoutCart) {
            const p = dbState.products.find(prod => prod.id === item.id);
            if (!p) continue;
            
            if (p.stock < item.qty) {
                showToast(`Insufficient stock for ${p.name}! Only ${p.stock} left.`, "danger");
                return;
            }
        }
        
        // 2. Process stock deduction
        checkoutCart.forEach(item => {
            const p = dbState.products.find(prod => prod.id === item.id);
            if (p) p.stock -= item.qty;
        });
        
        // 3. Update customer loyalty profile metrics
        const cId = customerSelect.value;
        const custObj = dbState.customers.find(c => c.id === cId);
        const customerName = custObj ? custObj.name : 'Walk-in Customer';
        
        const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const discountPercent = parseFloat(document.getElementById('bill-discount').value) || 0;
        const discountAmt = subtotal * (discountPercent / 100);
        const taxableAmount = subtotal - discountAmt;
        const grandTotal = taxableAmount * (1 + 0.08);
        
        if (custObj) {
            custObj.visits++;
            custObj.totalSpent += grandTotal;
        }
        
        // 4. Create new Order transaction
        const nextNum = String(dbState.orders.length + 1).padStart(3, '0');
        const newOrderId = `ORD${nextNum}`;
        const todayStr = new Date().toISOString().split('T')[0];
        
        dbState.orders.push({
            id: newOrderId,
            customerName: customerName,
            date: todayStr,
            total: grandTotal,
            itemsCount: checkoutCart.reduce((sum, item) => sum + item.qty, 0),
            status: "Delivered",
            paymentStatus: "Paid"
        });
        
        // Show success animation and reset POS
        showToast(`Transaction ${newOrderId} generated! Invoice printed.`, "success");
        
        checkoutCart = [];
        if (discInput) discInput.value = 0;
        if (customerSelect) customerSelect.value = '';
        
        drawProductsGrid();
        updateCartUI();
    };
    
    // Run initial drawings
    drawProductsGrid();
    updateCartUI();
}
