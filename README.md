# Inventory Management System

A modern web application for managing oil and A4 paper inventory with customer order tracking and location recording.

## Features

### 📦 Stock Management
- Track current stock levels for oil (bottles) and A4 paper (reams)
- Quick add/remove buttons for stock adjustments
- Bulk stock addition through forms
- Real-time stock display

### 🛒 Customer Orders
- Process customer orders with automatic stock deduction
- Record customer names and delivery locations
- Order history with timestamps
- Stock validation (prevents overselling)

### 💾 Data Persistence
- All data saved to browser's local storage
- Automatic data backup on every change
- Export functionality for data backup (Ctrl/Cmd + E)

### 📱 Modern UI
- Responsive design works on desktop, tablet, and mobile
- Beautiful gradient backgrounds and animations
- Intuitive icons and visual feedback
- Real-time notifications for actions

## How to Use

### Getting Started
1. Open `index.html` in your web browser
2. The app will load with zero stock for both items

### Managing Stock
1. **Add Stock**: Use the "Add Stock" section to add inventory
   - Select item type (Oil or A4 Paper)
   - Enter quantity
   - Click "Add to Stock"

2. **Quick Adjustments**: Use the +/- buttons on stock cards for single unit changes

### Processing Orders
1. Fill in the customer order form:
   - Customer Name
   - Item (Oil or A4 Paper)
   - Quantity needed
   - Delivery Location
2. Click "Process Order"
3. Stock will automatically be deducted
4. Order will appear in the recent orders list

### Viewing Order History
- Recent orders are displayed at the bottom
- Shows customer name, item, quantity, and delivery location
- Orders are sorted by most recent first
- Up to 50 orders are kept in history

## Technical Details

### Files Structure
```
inventory-app/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and responsive design
├── script.js       # JavaScript functionality
└── README.md       # This documentation
```

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses HTML5 localStorage for data persistence

### Data Storage
- All data stored locally in browser
- No server required
- Data persists between browser sessions
- Use Ctrl/Cmd + E to export backup

## Keyboard Shortcuts
- **Ctrl/Cmd + E**: Export data backup

## Mobile Support
The application is fully responsive and works well on:
- Desktop computers
- Tablets
- Mobile phones

## Security Notes
- All data stored locally in your browser
- No data sent to external servers
- Safe to use for business inventory management

## Troubleshooting

### Data Not Saving
- Ensure JavaScript is enabled in your browser
- Check that localStorage is not disabled
- Try refreshing the page

### Stock Shows Incorrect Numbers
- Use the export function to backup data
- Clear browser cache and reload
- Re-enter stock manually if needed

### Orders Not Processing
- Verify sufficient stock is available
- Check all form fields are filled correctly
- Ensure quantity is a positive number

## Future Enhancements
Potential features that could be added:
- Barcode scanning
- Multiple locations support
- Supplier management
- Automated reorder alerts
- Sales reporting
- Print order receipts


