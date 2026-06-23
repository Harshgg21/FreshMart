// FreshMart - Core Simulation Engine with Real API Backend
const API_BASE = 'http://localhost:3001/api';

// ============================================================
// THEME TOGGLE SYSTEM
// ============================================================
(function () {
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

document.addEventListener('DOMContentLoaded', () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    _syncThemeButton(theme);
});

// Helper for Fetch
async function apiFetch(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            headers: { 'Content-Type': 'application/json' },
            ...options
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
            throw new Error(data.data || data.message || 'API Error');
        }
        return data.data;
    } catch (err) {
        showToast(err.message, 'danger');
        throw err;
    }
}

function initNavLinks() {
    document.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.endsWith('.html') && !href.startsWith('http') && href !== 'index.html') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = href;
            });
        }
    });
}

function triggerNavigation(targetUrl) {
    window.location.href = targetUrl;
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
    if (type === 'danger' || type === 'warning') {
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

    setTimeout(() => {
        toast.classList.add('active');
    }, 10);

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
            openModal(modalId);
        });
    });

    document.querySelectorAll('[data-modal-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) modal.classList.remove('active');
        });
    });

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
    initNavLinks();
    initClock();
    initSidebarToggle();
    initModals();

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

function initLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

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
async function renderDashboard() {
    document.getElementById('metric-total-products').textContent = "Loading...";
    document.getElementById('metric-low-stock').textContent = "Loading...";
    document.getElementById('metric-active-suppliers').textContent = "Loading...";
    document.getElementById('metric-total-sales').textContent = "Loading...";

    try {
        const [products, lowStock, orders, suppliers] = await Promise.all([
            apiFetch('/products'),
            apiFetch('/inventory/low-stock'),
            apiFetch('/orders'),
            apiFetch('/suppliers')
        ]);

        const totalProducts = products.length;
        const lowStockCount = lowStock.length;
        const activeSuppliers = suppliers.length;

        const paidOrders = orders.filter(o => o.Total_Amount); // Assuming all in db are completed/paid
        const totalSales = orders.reduce((sum, o) => sum + parseFloat(o.Total_Amount || 0), 0);

        document.getElementById('metric-total-products').textContent = totalProducts;
        document.getElementById('metric-low-stock').textContent = lowStockCount;
        document.getElementById('metric-active-suppliers').textContent = activeSuppliers;
        document.getElementById('metric-total-sales').textContent = `₹${totalSales.toFixed(2)}`;
        
        const lowStockTable = document.getElementById('dashboard-low-stock-body');
        if (lowStockTable) {
            if (lowStock.length === 0) {
                lowStockTable.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-secondary);">No low stock items. All inventory levels optimal!</td></tr>`;
            } else {
                lowStockTable.innerHTML = lowStock.map(p => {
                    const badgeClass = p.Stock === 0 ? 'danger' : 'warning';
                    const statusText = p.Stock === 0 ? 'Out of Stock' : 'Low Stock';
                    return `
                        <tr>
                            <td><strong>${p.Product_Name}</strong></td>
                            <td>${p.Supplier_Name || 'N/A'}</td>
                            <td style="color: var(--danger); font-weight: 600;">${p.Stock} units</td>
                            <td><span class="badge ${badgeClass}">${statusText}</span></td>
                        </tr>
                    `;
                }).join('');
            }
        }
        
        const recentOrdersTable = document.getElementById('dashboard-recent-orders-body');
        if (recentOrdersTable) {
            const sortedOrders = [...orders].reverse().slice(0, 5);
            recentOrdersTable.innerHTML = sortedOrders.map(o => {
                const statusClass = o.Status === 'Delivered' ? 'success' : o.Status === 'Shipped' ? 'info' : 'warning';
                return `
                    <tr>
                        <td><code>${o.Order_ID}</code></td>
                        <td>${o.Customer_Name || 'Walk-in'}</td>
                        <td>₹${parseFloat(o.Total_Amount || 0).toFixed(2)}</td>
                        <td><span class="badge ${statusClass}">${o.Status}</span></td>
                        <td><span class="badge success">Paid</span></td>
                    </tr>
                `;
            }).join('');
        }
        
        const chartContainer = document.getElementById('sales-bar-chart');
        if (chartContainer) {
            const monthlySales = {};
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            
            const today = new Date();
            for (let i = 5; i >= 0; i--) {
                const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
                monthlySales[`${months[d.getMonth()]} ${d.getFullYear()}`] = 0;
            }
            
            orders.forEach(o => {
                if (o.Status === 'Cancelled') return;
                const d = new Date(o.Order_Date);
                const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
                if (monthlySales[key] !== undefined) {
                    monthlySales[key] += parseFloat(o.Total_Amount || 0);
                }
            });
            
            const maxSales = Math.max(...Object.values(monthlySales), 100);
            
            chartContainer.innerHTML = Object.entries(monthlySales).map(([month, total]) => {
                const heightPercent = Math.max((total / maxSales) * 100, 5);
                return `
                    <div class="chart-bar-wrapper">
                        <div class="chart-value">₹${total.toFixed(0)}</div>
                        <div class="chart-bar" style="height: ${heightPercent}%;"></div>
                        <div class="chart-label">${month.split(' ')[0]}</div>
                    </div>
                `;
            }).join('');
        }
        
        const donutCircle = document.getElementById('donut-circle-progress');
        const donutPercentage = document.getElementById('donut-percentage');
        if (donutCircle && donutPercentage) {
            const healthyProducts = totalProducts - lowStockCount;
            const healthPercent = totalProducts > 0 ? Math.round((healthyProducts / totalProducts) * 100) : 100;
            
            donutPercentage.textContent = `${healthPercent}%`;
            const circumference = 251.2;
            const strokeDashoffset = circumference - (healthPercent / 100) * circumference;
            donutCircle.style.strokeDasharray = `${circumference}`;
            donutCircle.style.strokeDashoffset = `${strokeDashoffset}`;
            
            if (healthPercent < 50) donutCircle.style.stroke = 'var(--danger)';
            else if (healthPercent < 80) donutCircle.style.stroke = 'var(--warning)';
            else donutCircle.style.stroke = 'var(--primary)';
        }
    } catch (e) {
        console.error("Dashboard render failed", e);
    }
}

// ==========================================
// PRODUCTS PAGE CRUD RENDERING
// ==========================================
let editingProductId = null;
let allProducts = [];

async function renderProducts() {
    const tableBody = document.getElementById('products-table-body');
    const supplierDropdown = document.getElementById('prod-supplier');
    
    if (!tableBody) return;
    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center;">Loading...</td></tr>`;
    
    try {
        const [products, suppliers] = await Promise.all([
            apiFetch('/products'),
            apiFetch('/suppliers')
        ]);
        allProducts = products;
        
        if (supplierDropdown) {
            supplierDropdown.innerHTML = `<option value="">Select Supplier</option>` + 
                suppliers.map(s => `<option value="${s.Supplier_ID}">${s.Supplier_Name}</option>`).join('');
        }
        
        filterProducts();
    } catch (e) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: red;">Failed to load products.</td></tr>`;
    }
    
    const searchInput = document.getElementById('product-search');
    const categorySelect = document.getElementById('product-category-filter');
    if (searchInput) searchInput.oninput = filterProducts;
    if (categorySelect) categorySelect.onchange = filterProducts;
    
    const form = document.getElementById('product-form');
    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            const Product_Name = document.getElementById('prod-name').value.trim();
            const Price = parseFloat(document.getElementById('prod-price').value);
            const Stock = parseInt(document.getElementById('prod-stock').value);
            const Category_ID = parseInt(document.getElementById('prod-category').value);
            const Supplier_ID = parseInt(document.getElementById('prod-supplier').value);
            
            const payload = { Product_Name, Price, Stock, Category_ID, Supplier_ID };
            
            try {
                if (editingProductId) {
                    await apiFetch(`/products/${editingProductId}`, {
                        method: 'PUT',
                        body: JSON.stringify(payload)
                    });
                    showToast(`Product updated successfully!`);
                } else {
                    await apiFetch('/products', {
                        method: 'POST',
                        body: JSON.stringify(payload)
                    });
                    showToast(`Product created successfully!`);
                }
                closeModal('product-modal');
                form.reset();
                editingProductId = null;
                renderProducts();
            } catch (err) {
                console.error("Save product failed", err);
            }
        };
    }
}

function filterProducts() {
    const tableBody = document.getElementById('products-table-body');
    const searchInput = document.getElementById('product-search');
    const categorySelect = document.getElementById('product-category-filter');
    
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const catFilter = categorySelect ? categorySelect.value : '';
    
    const filtered = allProducts.filter(p => {
        const matchesQuery = p.Product_Name.toLowerCase().includes(query) || String(p.Product_ID).includes(query);
        const catNameMatch = p.Category_Name ? p.Category_Name : p.Category_ID;
        const matchesCat = catFilter === '' || String(catNameMatch).toLowerCase() === String(catFilter).toLowerCase();
        return matchesQuery && matchesCat;
    });
    
    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">No products match your search.</td></tr>`;
        return;
    }
    
    tableBody.innerHTML = filtered.map(p => {
        const minStock = 10;
        const stockBadge = p.Stock === 0 
            ? `<span class="badge danger">Out of Stock (0)</span>` 
            : p.Stock <= minStock 
                ? `<span class="badge warning">Low Stock (${p.Stock})</span>` 
                : `<span class="badge success">In Stock (${p.Stock})</span>`;
                
        return `
            <tr>
                <td><code>${p.Product_ID}</code></td>
                <td><strong>${p.Product_Name}</strong></td>
                <td><span class="badge info">${p.Category_Name || p.Category_ID}</span></td>
                <td style="font-weight: 600;">₹${parseFloat(p.Price).toFixed(2)}</td>
                <td>${stockBadge}</td>
                <td>${p.Supplier_Name || 'Unknown'}</td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="icon-btn edit" onclick="triggerEditProduct('${p.Product_ID}')" title="Edit Product">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </button>
                        <button class="icon-btn delete" onclick="triggerDeleteProduct('${p.Product_ID}')" title="Delete Product">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

window.triggerEditProduct = async function(productId) {
    try {
        const prod = await apiFetch(`/products/${productId}`);
        editingProductId = productId;
        document.getElementById('modal-title-text').textContent = 'Edit Product Details';
        document.getElementById('prod-name').value = prod.Product_Name;
        document.getElementById('prod-category').value = prod.Category_ID || 1;
        document.getElementById('prod-price').value = prod.Price;
        document.getElementById('prod-stock').value = prod.Stock;
        document.getElementById('prod-min-stock').value = 10;
        document.getElementById('prod-supplier').value = prod.Supplier_ID || '';
        openModal('product-modal');
    } catch(e) {
        console.error(e);
    }
};

window.triggerDeleteProduct = async function(productId) {
    if (confirm(`Are you sure you want to delete Product ID: ${productId}?`)) {
        try {
            await apiFetch(`/products/${productId}`, { method: 'DELETE' });
            showToast(`Product ${productId} deleted successfully.`, "warning");
            renderProducts();
        } catch(e) {
            console.error(e);
        }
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
let allInventory = [];

async function renderInventory() {
    const tableBody = document.getElementById('inventory-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">Loading...</td></tr>`;
    
    try {
        allInventory = await apiFetch('/inventory');
        filterInventory();
    } catch(e) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: red;">Failed to load inventory.</td></tr>`;
    }
    
    const searchInput = document.getElementById('inventory-search');
    const statusFilter = document.getElementById('inventory-status-filter');
    if (searchInput) searchInput.oninput = filterInventory;
    if (statusFilter) statusFilter.onchange = filterInventory;
}

function filterInventory() {
    const tableBody = document.getElementById('inventory-table-body');
    const searchInput = document.getElementById('inventory-search');
    const statusFilter = document.getElementById('inventory-status-filter');
    
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filterVal = statusFilter ? statusFilter.value : 'all';
    
    const filtered = allInventory.filter(p => {
        const matchesQuery = p.Product_Name.toLowerCase().includes(query) || String(p.Product_ID).includes(query);
        const minStock = 50;
        let matchesStatus = true;
        if (filterVal === 'low') matchesStatus = p.Stock > 0 && p.Stock <= minStock;
        else if (filterVal === 'out') matchesStatus = p.Stock === 0;
        else if (filterVal === 'normal') matchesStatus = p.Stock > minStock;
        return matchesQuery && matchesStatus;
    });
    
    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No stock items matching rules.</td></tr>`;
        return;
    }
    
    tableBody.innerHTML = filtered.map(p => {
        const minStock = 50;
        const statusClass = p.Stock === 0 ? 'danger' : p.Stock <= minStock ? 'warning' : 'success';
        const statusText = p.Stock === 0 ? 'Out of Stock' : p.Stock <= minStock ? 'Low Stock' : 'Optimal';
        return `
            <tr>
                <td><code>${p.Product_ID}</code></td>
                <td><strong>${p.Product_Name}</strong></td>
                <td style="font-weight: 500;">${p.Stock} units</td>
                <td>${minStock} units</td>
                <td><span class="badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button class="icon-btn" onclick="adjustStock('${p.Product_ID}', -5)" title="Remove 5 units">-5</button>
                        <button class="icon-btn" onclick="adjustStock('${p.Product_ID}', -1)" title="Remove 1 unit">-1</button>
                        <button class="icon-btn" onclick="adjustStock('${p.Product_ID}', 1)" title="Add 1 unit">+1</button>
                        <button class="icon-btn" onclick="adjustStock('${p.Product_ID}', 5)" title="Add 5 units">+5</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

window.adjustStock = async function(productId, amount) {
    const prod = allInventory.find(p => p.Product_ID == productId);
    if (!prod) return;
    
    const newStock = Math.max(0, prod.Stock + amount);
    try {
        await apiFetch(`/inventory/${productId}/stock`, {
            method: 'PUT',
            body: JSON.stringify({ Stock: newStock })
        });
        showToast(`Stock updated to ${newStock} units.`);
        renderInventory();
    } catch(e) {
        console.error(e);
    }
};

window.triggerAutoReorder = async function() {
    try {
        const lowStockItems = await apiFetch('/inventory/low-stock');
        if (lowStockItems.length > 0) {
            for (let item of lowStockItems) {
                await apiFetch(`/inventory/${item.Product_ID}/stock`, {
                    method: 'PUT',
                    body: JSON.stringify({ Stock: item.Stock + 40 })
                });
            }
            showToast(`Auto-reorder generated for ${lowStockItems.length} low-stock products. Stock replenished!`, "success");
            renderInventory();
        } else {
            showToast("All items have sufficient stock. Auto-reorder not required.", "info");
        }
    } catch(e) {
        console.error(e);
    }
};

// ==========================================
// SUPPLIERS PAGE CRUD RENDERING
// ==========================================
let editingSupplierId = null;
let allSuppliers = [];

async function renderSuppliers() {
    const tableBody = document.getElementById('suppliers-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center;">Loading...</td></tr>`;
    
    try {
        allSuppliers = await apiFetch('/suppliers');
        filterSuppliers();
    } catch(e) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: red;">Failed to load suppliers.</td></tr>`;
    }
    
    const searchInput = document.getElementById('supplier-search');
    if (searchInput) searchInput.oninput = filterSuppliers;
    
    const form = document.getElementById('supplier-form');
    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            const Supplier_Name = document.getElementById('sup-name').value.trim();
            const Contact_No = document.getElementById('sup-contact').value.trim();
            const Email = document.getElementById('sup-email').value.trim();
            const GST_Number = "GSTIN" + Math.floor(Math.random() * 10000); 
            
            const payload = { Supplier_Name, Contact_No, Address: Email, GST_Number };
            
            try {
                if (editingSupplierId) {
                    await apiFetch(`/suppliers/${editingSupplierId}`, {
                        method: 'PUT',
                        body: JSON.stringify(payload)
                    });
                    showToast(`Supplier updated!`);
                } else {
                    await apiFetch('/suppliers', {
                        method: 'POST',
                        body: JSON.stringify(payload)
                    });
                    showToast(`Supplier registered!`);
                }
                closeModal('supplier-modal');
                form.reset();
                editingSupplierId = null;
                renderSuppliers();
            } catch(err) {
                console.error(err);
            }
        };
    }
}

function filterSuppliers() {
    const tableBody = document.getElementById('suppliers-table-body');
    const searchInput = document.getElementById('supplier-search');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    const filtered = allSuppliers.filter(s => {
        return s.Supplier_Name.toLowerCase().includes(query) || String(s.Supplier_ID).includes(query);
    });
    
    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">No suppliers found.</td></tr>`;
        return;
    }
    
    tableBody.innerHTML = filtered.map(s => {
        return `
            <tr>
                <td><code>${s.Supplier_ID}</code></td>
                <td><strong>${s.Supplier_Name}</strong></td>
                <td>${s.Contact_No || 'N/A'}</td>
                <td>${s.Address || 'N/A'}</td>
                <td><span class="badge info">${s.Product_Count || 0} Products</span></td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="icon-btn edit" onclick="triggerEditSupplier('${s.Supplier_ID}')" title="Edit Supplier">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </button>
                        <button class="icon-btn delete" onclick="triggerDeleteSupplier('${s.Supplier_ID}')" title="Delete Supplier">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

window.triggerEditSupplier = function(supId) {
    const s = allSuppliers.find(sup => sup.Supplier_ID == supId);
    if (!s) return;
    editingSupplierId = supId;
    document.getElementById('supplier-modal-title').textContent = 'Edit Supplier Info';
    document.getElementById('sup-name').value = s.Supplier_Name;
    document.getElementById('sup-contact').value = s.Contact_No;
    document.getElementById('sup-email').value = s.Address;
    openModal('supplier-modal');
};

window.triggerDeleteSupplier = async function(supId) {
    if (confirm(`Delete supplier ${supId}?`)) {
        try {
            await apiFetch(`/suppliers/${supId}`, { method: 'DELETE' });
            showToast(`Supplier deleted.`, "warning");
            renderSuppliers();
        } catch(e) {
            console.error(e);
        }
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
let allCustomers = [];

async function renderCustomers() {
    const tableBody = document.getElementById('customers-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">Loading...</td></tr>`;
    
    try {
        allCustomers = await apiFetch('/customers');
        filterCustomers();
    } catch(e) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: red;">Failed to load customers.</td></tr>`;
    }
    
    const searchInput = document.getElementById('customer-search');
    if (searchInput) searchInput.oninput = filterCustomers;
    
    const form = document.getElementById('customer-form');
    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            const Customer_Name = document.getElementById('cust-name').value.trim();
            const Phone = document.getElementById('cust-phone').value.trim();
            const Email = document.getElementById('cust-email').value.trim();
            
            const payload = { Customer_Name, Phone, Email, Address: "N/A", Registration_Date: new Date().toISOString().split('T')[0], Loyalty_Points: 0 };
            
            try {
                if (editingCustomerId) {
                    await apiFetch(`/customers/${editingCustomerId}`, {
                        method: 'PUT',
                        body: JSON.stringify(payload)
                    });
                    showToast(`Customer updated!`);
                } else {
                    await apiFetch('/customers', {
                        method: 'POST',
                        body: JSON.stringify(payload)
                    });
                    showToast(`Customer registered!`);
                }
                closeModal('customer-modal');
                form.reset();
                editingCustomerId = null;
                renderCustomers();
            } catch(err) {
                console.error(err);
            }
        };
    }
}

function filterCustomers() {
    const tableBody = document.getElementById('customers-table-body');
    const searchInput = document.getElementById('customer-search');
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    
    const filtered = allCustomers.filter(c => {
        return c.Customer_Name.toLowerCase().includes(query) || String(c.Customer_ID).includes(query);
    });
    
    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No customers found.</td></tr>`;
        return;
    }
    
    tableBody.innerHTML = filtered.map(c => {
        return `
            <tr>
                <td><code>${c.Customer_ID}</code></td>
                <td><strong>${c.Customer_Name}</strong></td>
                <td>${c.Phone}</td>
                <td>${c.Email}</td>
                <td>${c.Loyalty_Points} pts</td>
                <td style="font-weight: 600; color: var(--primary);">Member</td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="icon-btn edit" onclick="triggerEditCustomer('${c.Customer_ID}')" title="Edit Info">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </button>
                        <button class="icon-btn delete" onclick="triggerDeleteCustomer('${c.Customer_ID}')" title="Delete Profile">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

window.triggerEditCustomer = function(custId) {
    const c = allCustomers.find(cust => cust.Customer_ID == custId);
    if (!c) return;
    editingCustomerId = custId;
    document.getElementById('customer-modal-title').textContent = 'Edit Customer Profile';
    document.getElementById('cust-name').value = c.Customer_Name;
    document.getElementById('cust-phone').value = c.Phone;
    document.getElementById('cust-email').value = c.Email;
    openModal('customer-modal');
};

window.triggerDeleteCustomer = async function(custId) {
    if (confirm(`Delete customer ${custId}?`)) {
        try {
            await apiFetch(`/customers/${custId}`, { method: 'DELETE' });
            showToast(`Customer profile deleted.`, "warning");
            renderCustomers();
        } catch(e) {
            console.error(e);
        }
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
let allOrders = [];

async function renderOrders() {
    const tableBody = document.getElementById('orders-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center;">Loading...</td></tr>`;
    
    try {
        allOrders = await apiFetch('/orders');
        filterOrders();
    } catch(e) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: red;">Failed to load orders.</td></tr>`;
    }
    
    const searchInput = document.getElementById('order-search');
    const statusFilter = document.getElementById('order-status-filter');
    if (searchInput) searchInput.oninput = filterOrders;
    if (statusFilter) statusFilter.onchange = filterOrders;
}

function filterOrders() {
    const tableBody = document.getElementById('orders-table-body');
    const searchInput = document.getElementById('order-search');
    const statusFilter = document.getElementById('order-status-filter');
    
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filterVal = statusFilter ? statusFilter.value : 'all';
    
    const filtered = allOrders.filter(o => {
        const matchesQuery = String(o.Customer_Name).toLowerCase().includes(query) || String(o.Order_ID).toLowerCase().includes(query);
        const matchesStatus = filterVal === 'all' || o.Status === filterVal;
        return matchesQuery && matchesStatus;
    });
    
    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">No transactions matches this query.</td></tr>`;
        return;
    }
    
    tableBody.innerHTML = filtered.map(o => {
        const statusClass = o.Status === 'Delivered' ? 'success' : o.Status === 'Shipped' ? 'info' : o.Status === 'Cancelled' ? 'danger' : 'warning';
        return `
            <tr>
                <td><code>${o.Order_ID}</code></td>
                <td>${new Date(o.Order_Date).toLocaleDateString() || o.Order_Date}</td>
                <td><strong>${o.Customer_Name || o.Customer_ID || 'Walk-in Customer'}</strong></td>
                <td>Items</td>
                <td style="font-weight:600;">₹${parseFloat(o.Total_Amount).toFixed(2)}</td>
                <td>
                    <select class="form-control btn-sm" style="width: auto; padding: 4px 24px 4px 10px;" onchange="updateOrderStatus('${o.Order_ID}', this.value)">
                        <option value="Pending" ${o.Status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="Shipped" ${o.Status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="Delivered" ${o.Status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="Cancelled" ${o.Status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td>
                    <button class="badge success" onclick="viewOrder('${o.Order_ID}')" title="Click to view details">View</button>
                </td>
            </tr>
        `;
    }).join('');
}

window.updateOrderStatus = async function(orderId, nextStatus) {
    try {
        await apiFetch(`/orders/${orderId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ Status: nextStatus })
        });
        showToast(`Order ${orderId} marked as ${nextStatus}!`);
        renderOrders();
    } catch(e) {
        console.error(e);
    }
};

window.viewOrder = async function(orderId) {
    try {
        const orderData = await apiFetch(`/orders/${orderId}`);
        const items = orderData.items || [];
        const itemText = items.map(i => `${i.Product_Name} (x${i.Quantity}) - ₹${i.Price}`).join('\\n');
        alert(`Order ID: ${orderId}\\nCustomer ID: ${orderData.Customer_ID}\\nTotal: ₹${orderData.Total_Amount}\\nItems:\\n${itemText}`);
    } catch(e) {
        console.error(e);
    }
};

// ==========================================
// INTERACTIVE POINT-OF-SALE (POS) BILLING
// ==========================================
let checkoutCart = [];
let billingProducts = [];
let billingCustomers = [];

async function renderBilling() {
    const pGrid = document.getElementById('billing-products');
    const customerList = document.getElementById('customer-list');
    if (!pGrid) return;
    
    pGrid.innerHTML = `<div style="text-align:center; padding: 20px;">Loading Products...</div>`;
    
    try {
        const [products, customers] = await Promise.all([
            apiFetch('/products'),
            apiFetch('/customers')
        ]);
        billingProducts = products;
        billingCustomers = customers;
        
        if (customerList) {
            customerList.innerHTML = `<option value="Walk-in Customer">` + 
                customers.map(c => {
                    const searchVal = c.Email ? c.Email : c.Customer_Name;
                    return `<option value="${searchVal}">${c.Customer_Name}</option>`;
                }).join('');
        }
        
        drawProductsGrid();
        updateCartUI();
    } catch(e) {
        pGrid.innerHTML = `<div style="text-align:center; padding: 20px; color:red;">Failed to load billing dependencies.</div>`;
    }
}

function drawProductsGrid() {
    const pGrid = document.getElementById('billing-products');
    if (!pGrid) return;
    
    pGrid.innerHTML = billingProducts.map(p => {
        const outStr = p.Stock === 0 ? 'out-of-stock' : '';
        return `
            <div class="billing-product-card ${outStr}" onclick="addToCart('${p.Product_ID}')">
                <div>
                    <div class="billing-product-name">${p.Product_Name}</div>
                    <div class="billing-product-cat">${p.Category_Name || p.Category_ID}</div>
                </div>
                <div class="billing-product-footer">
                    <div class="billing-product-price">₹${parseFloat(p.Price).toFixed(2)}</div>
                    <div class="billing-product-stock">${p.Stock} left</div>
                </div>
            </div>
        `;
    }).join('');
}

window.addToCart = function(productId) {
    const prod = billingProducts.find(p => p.Product_ID == productId);
    if (!prod || prod.Stock <= 0) {
        showToast("Product is currently out of stock!", "danger");
        return;
    }
    
    const existing = checkoutCart.find(item => item.id == productId);
    if (existing) {
        if (existing.qty >= prod.Stock) {
            showToast(`Cannot add more than ${prod.Stock} available units.`, "warning");
            return;
        }
        existing.qty++;
    } else {
        checkoutCart.push({
            id: prod.Product_ID,
            name: prod.Product_Name,
            price: parseFloat(prod.Price),
            qty: 1,
            maxStock: prod.Stock
        });
    }
    
    showToast(`Added ${prod.Product_Name} to checkout basket.`);
    updateCartUI();
};

window.adjustCartQty = function(productId, delta) {
    const idx = checkoutCart.findIndex(item => item.id == productId);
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
    checkoutCart = checkoutCart.filter(item => item.id != productId);
    showToast("Item removed.");
    updateCartUI();
};

function updateCartUI() {
    const cartTable = document.getElementById('cart-table-body');
    const receiptPreview = document.getElementById('receipt-preview-content');
    if (!cartTable) return;
    
    if (checkoutCart.length === 0) {
        cartTable.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 30px 0;">Cart is empty. Click products on the left to add them.</td></tr>`;
        document.getElementById('bill-subtotal').textContent = '₹0.00';
        document.getElementById('bill-tax').textContent = '₹0.00';
        document.getElementById('bill-total').textContent = '₹0.00';
        if (receiptPreview) receiptPreview.innerHTML = `<div style="text-align:center; padding-top:40px; color:var(--text-secondary);">Select products to compose a simulated receipt.</div>`;
        return;
    }
    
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
    
    const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discEl = document.getElementById('bill-discount');
    const discountPercent = discEl ? (parseFloat(discEl.value) || 0) : 0;
    const discountAmt = subtotal * (discountPercent / 100);
    
    const taxableAmount = subtotal - discountAmt;
    const taxRate = 0.08;
    const taxAmt = taxableAmount * taxRate;
    const grandTotal = taxableAmount + taxAmt;
    
    document.getElementById('bill-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('bill-tax').textContent = `₹${taxAmt.toFixed(2)}`;
    document.getElementById('bill-total').textContent = `₹${grandTotal.toFixed(2)}`;
    
    const customerSearch = document.getElementById('bill-customer-search');
    let custName = 'Walk-in Customer';
    if (customerSearch && customerSearch.value && customerSearch.value.trim() !== '' && customerSearch.value !== 'Walk-in Customer') {
        const inputVal = customerSearch.value.trim();
        const custObj = billingCustomers.find(c => 
            (c.Email && c.Email.toLowerCase() === inputVal.toLowerCase()) || 
            (c.Customer_Name && c.Customer_Name.toLowerCase() === inputVal.toLowerCase())
        );
        custName = custObj ? custObj.Customer_Name : 'New Customer (Pending)';
    }
    
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().split(' ')[0];
    
    let receiptText = `
<div class="receipt-header">
<div class="receipt-title">FRESHMART GROCERS</div>
<div>Smart Grocery Management Made Simple</div>
</div>
<div class="receipt-divider"></div>
<div class="receipt-row"><span>Date: ${dateStr}</span></div>
<div class="receipt-row"><span>Time: ${timeStr}</span></div>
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
<div class="receipt-row"><span>Tax (8%):</span> <span>₹${taxAmt.toFixed(2)}</span></div>
<div class="receipt-divider"></div>
<div class="receipt-row" style="font-weight:bold; font-size:1.0rem; color:var(--primary);">
<span>GRAND TOTAL:</span> <span>₹${grandTotal.toFixed(2)}</span>
</div>
<div class="receipt-divider"></div>
<div style="text-align:center; font-style:italic; margin-top:10px;">
Thank you for shopping at FreshMart!
</div>
`;
    if (receiptPreview) {
        receiptPreview.innerHTML = receiptText;
    }
}

const discInput = document.getElementById('bill-discount');
if (discInput) discInput.addEventListener('input', updateCartUI);
const customerSearch = document.getElementById('bill-customer-search');
if (customerSearch) customerSearch.addEventListener('input', updateCartUI);

window.processCheckout = async function() {
    if (checkoutCart.length === 0) {
        showToast("No items in basket to checkout.", "warning");
        return;
    }
    
    for (const item of checkoutCart) {
        const p = billingProducts.find(prod => prod.Product_ID == item.id);
        if (!p) continue;
        if (p.Stock < item.qty) {
            showToast(`Insufficient stock for ${p.Product_Name}! Only ${p.Stock} left.`, "danger");
            return;
        }
    }
    
    const customerSearch = document.getElementById('bill-customer-search');
    let cId = null;
    if (customerSearch && customerSearch.value) {
        const inputVal = customerSearch.value.trim();
        const custObj = billingCustomers.find(c => 
            (c.Email && c.Email.toLowerCase() === inputVal.toLowerCase()) || 
            (c.Customer_Name && c.Customer_Name.toLowerCase() === inputVal.toLowerCase())
        );
        if (custObj) {
            cId = custObj.Customer_ID;
        } else if (inputVal !== '' && inputVal.toLowerCase() !== 'walk-in customer') {
            let providedName = window.prompt(`New customer detected!\nPlease enter the name for "${inputVal}":`);
            if (providedName === null || providedName.trim() === '') {
                showToast("Checkout cancelled. A name is required to register a new customer.", "warning");
                return;
            }
            providedName = providedName.trim();
            const isEmail = inputVal.includes('@');
            const newEmail = isEmail ? inputVal : '';
            try {
                const newCust = await apiFetch('/customers', {
                    method: 'POST',
                    body: JSON.stringify({ Customer_Name: providedName, Phone: '', Email: newEmail, Address: 'Walk-in', Registration_Date: new Date().toISOString().split('T')[0], Loyalty_Points: 0 })
                });
                if (newCust && newCust.Customer_ID) {
                    cId = newCust.Customer_ID;
                    billingCustomers.push({ Customer_ID: cId, Customer_Name: providedName, Email: newEmail });
                }
            } catch (err) {
                console.error("Failed to auto-create customer", err);
            }
        }
    }
    
    const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discEl = document.getElementById('bill-discount');
    const discountPercent = discEl ? parseFloat(discEl.value) || 0 : 0;
    const discountAmt = subtotal * (discountPercent / 100);
    const taxableAmount = subtotal - discountAmt;
    const grandTotal = taxableAmount * 1.08;
    
    const payload = {
        Order_Date: new Date().toISOString().split('T')[0],
        Total_Amount: grandTotal,
        Status: 'Delivered',
        Discount: discountAmt,
        Customer_ID: cId || null, 
        Agent_ID: 1, 
        Payment: {
            Amount: grandTotal,
            Payment_Mode: 'Cash',
            Payment_Status: 'Completed',
            Payment_Date: new Date().toISOString().split('T')[0]
        },
        Items: checkoutCart.map(i => ({
            Product_ID: i.id,
            Quantity: i.qty,
            Price: i.price
        }))
    };
    
    try {
        const result = await apiFetch('/orders', {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        
        // Stock deduction is now handled natively via the backend SQL transaction
        // Update local state simply for UX without needing new PUT calls
        for (const item of checkoutCart) {
            const p = billingProducts.find(prod => prod.Product_ID == item.id);
            if (p) {
                p.Stock -= item.qty;
            }
        }
        
        showToast(`Transaction successful! Order ID: ${result.Order_ID}`, "success");
        
        checkoutCart = [];
        if (discEl) discEl.value = 0;
        if (customerSearch) customerSearch.value = '';
        
        drawProductsGrid();
        updateCartUI();
    } catch(err) {
        console.error("Checkout failed", err);
    }
};
