// Translation objects
const translations = {
    en: {
        title: "Abu Asif IMS",
        subtitle: "Track your Oil and PP 4 stock",
        current_stock: "Current Stock",
        oil: "Oil",
        a4_paper: "A4 Paper",
        bottles: "bottles",
        reams: "reams",
        manage_stock: "Manage Stock",
        set_initial_stock: "Set Initial Stock",
        oil_stock: "OIL-001 Stock:",
        a4_stock: "PPR-001 Stock:",
        add_more_stock: "Add More Stock",
        item_type: "Item Type:",
        select_item: "Select item...",
        quantity: "Quantity:",
        add_to_stock: "Add to Stock",
        customer_orders: "Customer Orders",
        customer_name: "Customer Name:",
        item: "Item:",
        delivery_location: "Delivery Location:",
        process_order: "Process Order",
        recent_orders: "Recent Orders",
        export_csv: "Export CSV",
        export_json: "Export JSON",
        total_orders: "Total Orders",
        todays_orders: "Today's Orders",
        last_order: "Last Order",
        no_orders: "No orders yet"
    },
    ur: {
        title: "ابو آصف آئی ایم ایس",
        subtitle: "اپنے آئل اور پی پی 4 اسٹاک کو ٹریک کریں",
        current_stock: "موجودہ اسٹاک",
        oil: "آئل",
        a4_paper: "اے 4 پیپر",
        bottles: "بوتلیں",
        reams: "ریمس",
        manage_stock: "اسٹاک مینج کریں",
        set_initial_stock: "ابتدائی اسٹاک سیٹ کریں",
        oil_stock: "OIL-001 اسٹاک:",
        a4_stock: "PPR-001 اسٹاک:",
        add_more_stock: "مزید اسٹاک شامل کریں",
        item_type: "آئٹم کی قسم:",
        select_item: "آئٹم منتخب کریں...",
        quantity: "مقدار:",
        add_to_stock: "اسٹاک میں شامل کریں",
        customer_orders: "کسٹمر آرڈرز",
        customer_name: "کسٹمر کا نام:",
        item: "آئٹم:",
        delivery_location: "ڈیلیوری لوکیشن:",
        process_order: "آرڈر پروسیس کریں",
        recent_orders: "حالیہ آرڈرز",
        export_csv: "CSV ایکسپورٹ",
        export_json: "JSON ایکسپورٹ",
        total_orders: "کل آرڈرز",
        todays_orders: "آج کے آرڈرز",
        last_order: "آخری آرڈر",
        no_orders: "ابھی تک کوئی آرڈر نہیں"
    }
};

// Language management
let currentLanguage = localStorage.getItem('language') || 'en';

// Function to toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ur' : 'en';
    localStorage.setItem('language', currentLanguage);
    updateLanguage();
}

// Function to update language
function updateLanguage() {
    const elements = document.querySelectorAll('[data-translate]');
    const translation = translations[currentLanguage];
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translation[key]) {
            element.textContent = translation[key];
        }
    });
    
    // Update language button
    document.getElementById('current-lang').textContent = currentLanguage.toUpperCase();
    
    // Update document direction
    document.documentElement.setAttribute('dir', currentLanguage === 'ur' ? 'rtl' : 'ltr');
    
    // Update form placeholders and options
    updateFormElements();
}

// Function to update form elements
function updateFormElements() {
    const selectElements = document.querySelectorAll('select');
    selectElements.forEach(select => {
        const options = select.querySelectorAll('option');
        options.forEach(option => {
            if (option.hasAttribute('data-translate')) {
                const key = option.getAttribute('data-translate');
                if (translations[currentLanguage][key]) {
                    option.textContent = translations[currentLanguage][key];
                }
            }
        });
    });
}

// Inventory Management System
class InventoryManager {
    constructor() {
        this.inventory = {
            oil: 0,
            a4: 0
        };
        this.orders = [];
        this.loadData();
        this.initializeEventListeners();
        this.updateDisplay();
        
        // Initialize language system
        updateLanguage();
    }

    // Load data from localStorage
    loadData() {
        const savedInventory = localStorage.getItem('inventory');
        const savedOrders = localStorage.getItem('orders');
        
        if (savedInventory) {
            this.inventory = JSON.parse(savedInventory);
        }
        
        if (savedOrders) {
            this.orders = JSON.parse(savedOrders);
        }
    }

    // Save data to localStorage
    saveData() {
        localStorage.setItem('inventory', JSON.stringify(this.inventory));
        localStorage.setItem('orders', JSON.stringify(this.orders));
    }

    // Initialize event listeners
    initializeEventListeners() {
        // Initial stock form
        document.getElementById('initial-stock-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSetInitialStock();
        });

        // Add stock form
        document.getElementById('add-stock-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddStock();
        });

        // Order form
        document.getElementById('order-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleNewOrder();
        });

        // Load initial stock values into form
        this.loadInitialStockForm();
    }

    // Load initial stock form values
    loadInitialStockForm() {
        document.getElementById('initial-oil').value = this.inventory.oil;
        document.getElementById('initial-a4').value = this.inventory.a4;
    }

    // Handle setting initial stock
    handleSetInitialStock() {
        const oilStock = parseInt(document.getElementById('initial-oil').value) || 0;
        const a4Stock = parseInt(document.getElementById('initial-a4').value) || 0;

        if (oilStock < 0 || a4Stock < 0) {
            this.showMessage('Stock quantities cannot be negative', 'error');
            return;
        }

        this.inventory.oil = oilStock;
        this.inventory.a4 = a4Stock;
        this.saveData();
        this.updateDisplay();
        
        const oilText = currentLanguage === 'ur' ? 'آئل' : 'Oil';
        const paperText = currentLanguage === 'ur' ? 'اے 4 پیپر' : 'A4 Paper';
        this.showMessage(`Initial stock set: ${oilStock} ${oilText}, ${a4Stock} ${paperText}`, 'success');
    }

    // Handle adding stock
    handleAddStock() {
        const itemType = document.getElementById('item-type').value;
        const quantity = parseInt(document.getElementById('quantity').value);

        if (!itemType || !quantity || quantity <= 0) {
            this.showMessage('Please select an item and enter a valid quantity', 'error');
            return;
        }

        this.inventory[itemType] += quantity;
        this.saveData();
        this.updateDisplay();
        
        // Reset form
        document.getElementById('add-stock-form').reset();
        
        const itemName = itemType === 'oil' ? 
            (currentLanguage === 'ur' ? 'OIL-001 (آئل)' : 'OIL-001 (Oil)') : 
            (currentLanguage === 'ur' ? 'PPR-001 (اے 4 پیپر)' : 'PPR-001 (A4 Paper)');
        this.showMessage(`Added ${quantity} ${itemName} to stock`, 'success');
    }

    // Handle new customer order
    handleNewOrder() {
        const customerName = document.getElementById('customer-name').value.trim();
        const orderItem = document.getElementById('order-item').value;
        const orderQuantity = parseInt(document.getElementById('order-quantity').value);
        const deliveryLocation = document.getElementById('delivery-location').value.trim();

        if (!customerName || !orderItem || !orderQuantity || !deliveryLocation) {
            this.showMessage('Please fill in all order details', 'error');
            return;
        }

        if (orderQuantity <= 0) {
            this.showMessage('Please enter a valid quantity', 'error');
            return;
        }

        // Check if we have enough stock
        if (this.inventory[orderItem] < orderQuantity) {
            this.showMessage(`Insufficient stock! Available: ${this.inventory[orderItem]}`, 'error');
            return;
        }

        // Create order
        const order = {
            id: Date.now(),
            customerName,
            item: orderItem,
            quantity: orderQuantity,
            location: deliveryLocation,
            date: new Date().toLocaleString(),
            timestamp: Date.now()
        };

        // Deduct from inventory
        this.inventory[orderItem] -= orderQuantity;
        
        // Add to orders
        this.orders.unshift(order); // Add to beginning of array
        
        // Keep only last 50 orders
        if (this.orders.length > 50) {
            this.orders = this.orders.slice(0, 50);
        }

        this.saveData();
        this.updateDisplay();
        
        // Reset form
        document.getElementById('order-form').reset();
        
        const itemName = orderItem === 'oil' ? 
            (currentLanguage === 'ur' ? 'OIL-001 (آئل)' : 'OIL-001 (Oil)') : 
            (currentLanguage === 'ur' ? 'PPR-001 (اے 4 پیپر)' : 'PPR-001 (A4 Paper)');
        this.showMessage(`Order processed for ${customerName} - ${orderQuantity} ${itemName}`, 'success');
    }

    // Adjust stock (for +/- buttons)
    adjustStock(itemType, change) {
        const newValue = this.inventory[itemType] + change;
        
        if (newValue < 0) {
            this.showMessage('Stock cannot be negative', 'warning');
            return;
        }

        this.inventory[itemType] = newValue;
        this.saveData();
        this.updateDisplay();
        
        const action = change > 0 ? 'Added' : 'Removed';
        const itemName = itemType === 'oil' ? 
            (currentLanguage === 'ur' ? 'OIL-001 (آئل)' : 'OIL-001 (Oil)') : 
            (currentLanguage === 'ur' ? 'PPR-001 (اے 4 پیپر)' : 'PPR-001 (A4 Paper)');
        this.showMessage(`${action} 1 ${itemName}`, 'success');
    }

    // Update display
    updateDisplay() {
        // Update stock quantities
        document.getElementById('oil-stock').textContent = this.inventory.oil;
        document.getElementById('a4-stock').textContent = this.inventory.a4;
        
        // Update initial stock form
        this.loadInitialStockForm();
        
        // Update orders list and stats
        this.updateOrdersList();
        this.updateOrdersStats();
    }

    // Update orders list
    updateOrdersList() {
        const ordersList = document.getElementById('orders-list');
        
        if (this.orders.length === 0) {
            ordersList.innerHTML = '<p class="no-orders">No orders yet</p>';
            return;
        }

        const ordersHTML = this.orders.map(order => {
            const itemCode = order.item === 'oil' ? 'OIL-001' : 'PPR-001';
            const itemName = order.item === 'oil' ? 
                (currentLanguage === 'ur' ? 'آئل' : 'Oil') : 
                (currentLanguage === 'ur' ? 'اے 4 پیپر' : 'A4 Paper');
            const unit = order.item === 'oil' ? 
                (currentLanguage === 'ur' ? 'بوتلیں' : 'bottles') : 
                (currentLanguage === 'ur' ? 'ریمس' : 'reams');
            const orderDate = new Date(order.timestamp);
            const formattedDate = orderDate.toLocaleDateString();
            const formattedTime = orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            
            return `
                <div class="order-item">
                    <div class="order-header">
                        <div class="order-customer">${order.customerName}</div>
                        <div class="order-date">${formattedDate} at ${formattedTime}</div>
                    </div>
                    <div class="order-details">
                        <div class="order-detail">
                            <div class="order-detail-label">Item Code</div>
                            <div class="order-detail-value">${itemCode}</div>
                        </div>
                        <div class="order-detail">
                            <div class="order-detail-label">Item Name</div>
                            <div class="order-detail-value">${itemName}</div>
                        </div>
                        <div class="order-detail">
                            <div class="order-detail-label">Quantity</div>
                            <div class="order-detail-value">${order.quantity} ${unit}</div>
                        </div>
                        <div class="order-detail">
                            <div class="order-detail-label">Date</div>
                            <div class="order-detail-value">${formattedDate} ${formattedTime}</div>
                        </div>
                        <div class="order-location">
                            <div class="order-detail-label">Delivery Location</div>
                            <div class="order-detail-value">${order.location}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        ordersList.innerHTML = ordersHTML;
    }

    // Update orders statistics
    updateOrdersStats() {
        const totalOrders = this.orders.length;
        
        // Count today's orders
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayOrders = this.orders.filter(order => {
            const orderDate = new Date(order.timestamp);
            orderDate.setHours(0, 0, 0, 0);
            return orderDate.getTime() === today.getTime();
        }).length;
        
        // Get last order time
        let lastOrderTime = 'Never';
        if (this.orders.length > 0) {
            const lastOrder = new Date(this.orders[0].timestamp);
            const now = new Date();
            const diffMinutes = Math.floor((now - lastOrder) / (1000 * 60));
            
            if (diffMinutes < 1) {
                lastOrderTime = 'Just now';
            } else if (diffMinutes < 60) {
                lastOrderTime = `${diffMinutes}m ago`;
            } else if (diffMinutes < 1440) {
                const hours = Math.floor(diffMinutes / 60);
                lastOrderTime = `${hours}h ago`;
            } else {
                const days = Math.floor(diffMinutes / 1440);
                lastOrderTime = `${days}d ago`;
            }
        }
        
        // Update display
        document.getElementById('total-orders').textContent = totalOrders;
        document.getElementById('today-orders').textContent = todayOrders;
        document.getElementById('last-order-time').textContent = lastOrderTime;
    }

    // Show message
    showMessage(text, type = 'success') {
        const messageContainer = document.getElementById('message-container');
        const message = document.createElement('div');
        message.className = `message ${type}`;
        message.textContent = text;
        
        messageContainer.appendChild(message);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 3000);
    }
}

// Global functions for button clicks
function adjustStock(itemType, change) {
    inventoryManager.adjustStock(itemType, change);
}

// Initialize the application
let inventoryManager;

document.addEventListener('DOMContentLoaded', () => {
    inventoryManager = new InventoryManager();
});

// Export data function (for backup)
function exportData() {
    const data = {
        inventory: inventoryManager.inventory,
        orders: inventoryManager.orders,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `inventory-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    inventoryManager.showMessage('Data exported successfully!', 'success');
}

// Export to CSV function
function exportToCSV() {
    if (inventoryManager.orders.length === 0) {
        inventoryManager.showMessage('No orders to export', 'warning');
        return;
    }
    
    // Create CSV header
    const headers = ['Date', 'Time', 'Customer Name', 'Item Code', 'Item Name', 'Quantity', 'Unit', 'Delivery Location'];
    
    // Create CSV rows
    const rows = inventoryManager.orders.map(order => {
        const orderDate = new Date(order.timestamp);
        const date = orderDate.toLocaleDateString();
        const time = orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const itemCode = order.item === 'oil' ? 'OIL-001' : 'PPR-001';
        const itemName = order.item === 'oil' ? 
            (currentLanguage === 'ur' ? 'آئل' : 'Oil') : 
            (currentLanguage === 'ur' ? 'اے 4 پیپر' : 'A4 Paper');
        const unit = order.item === 'oil' ? 
            (currentLanguage === 'ur' ? 'بوتلیں' : 'bottles') : 
            (currentLanguage === 'ur' ? 'ریمس' : 'reams');
        
        return [
            date,
            time,
            order.customerName,
            itemCode,
            itemName,
            order.quantity,
            unit,
            order.location
        ];
    });
    
    // Combine headers and rows
    const csvContent = [headers, ...rows]
        .map(row => row.map(field => `"${field}"`).join(','))
        .join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `orders-export-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    inventoryManager.showMessage('Orders exported to CSV successfully!', 'success');
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + E to export data
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportData();
    }
});
