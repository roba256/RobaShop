# Roba Shop - Vanilla JavaScript E-Commerce Website

A modern, responsive e-commerce website built with **Vanilla JavaScript**, **Tailwind CSS**, and **localStorage** for data persistence. No build tools or npm dependencies required!

## 🚀 Features

### ✅ Complete CRUD Operations
- **Create**: Add new products via admin panel
- **Read**: Browse and view product catalog
- **Update**: Edit existing products (full edit functionality)
- **Delete**: Remove products with confirmation

### 🛒 Advanced Shopping Cart
- Add/remove items with quantity controls
- Persistent cart state using localStorage
- Real-time cart counter in navigation
- Enhanced cart page with order summary
- Clear cart functionality

### 🔍 Advanced Filtering & Search
- **Text Search**: Search by product name or category
- **Category Filter**: Filter by product categories
- **Price Range**: Set minimum and maximum price filters
- **Sorting**: Sort by name, price (low to high, high to low), category
- **Real-time Results**: Live search with debouncing
- **Results Counter**: Shows filtered vs total products

### ⭐ Reviews & Comments System
- Add product reviews with star ratings (1-5 stars)
- Display average rating on product pages
- Review history with user names and dates
- Beautiful star rating display
- Form validation for review submissions

### 🎨 Modern UI/UX
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Tailwind CSS**: Modern, clean styling
- **Feather Icons**: Beautiful icon library
- **Interactive Notifications**: Success/error messages
- **Smooth Transitions**: Hover effects and animations
- **Professional Layout**: Card-based design with shadows

## 📁 Project Structure

```
Roba/
├── index.html          # Main product listing page
├── admin.html          # Admin dashboard for CRUD operations
├── cart.html           # Shopping cart page
├── product.html        # Individual product details & reviews
├── js/
│   ├── main.js         # Product rendering, filtering, cart integration
│   ├── admin.js        # Admin CRUD operations
│   ├── cart.js         # Shopping cart functionality
│   └── product.js      # Product details & reviews
└── README.md           # This file
```

## 🎯 How to Use

### 1. **Browse Products** (index.html)
- View all products in a responsive grid
- Use the search bar to find specific products
- Filter by category, price range
- Sort products by various criteria
- Add products to cart directly from the listing

### 2. **Admin Panel** (admin.html)
- Add new products with name, price, category, and image URL
- Edit existing products (click Edit button)
- Delete products with confirmation
- View product inventory count
- Sample data is automatically loaded on first visit

### 3. **Shopping Cart** (cart.html)
- View all items in your cart
- Adjust quantities with +/- buttons
- Remove individual items
- See total price calculation
- Clear entire cart
- Navigate back to continue shopping

### 4. **Product Details** (product.html)
- View detailed product information
- See average rating and review count
- Add items to cart from product page
- Write and submit reviews
- View all customer reviews
- Star-based rating system

## 💾 Data Persistence

All data is stored in **localStorage**:
- `products`: Product catalog
- `cart`: Shopping cart items
- `reviews_[productId]`: Reviews for each product

## 🛠️ Technical Features

- **No Build Tools**: Pure HTML, CSS, JavaScript
- **No Dependencies**: Except CDN-loaded Tailwind CSS and Feather Icons
- **Responsive**: Mobile-first design
- **Accessible**: Proper form labels and ARIA attributes
- **Performance**: Debounced search, efficient DOM updates
- **Error Handling**: Form validation and user feedback

## 🌟 Sample Data

The application automatically loads sample products on first visit:
- Wireless Headphones (Electronics)
- Running Shoes (Sports)  
- Coffee Mug (Home)
