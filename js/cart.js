// Shopping cart functionality
const STORAGE_KEY = 'products';
const CART_KEY = 'cart';

// Load products from localStorage
function loadProducts() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Load cart from localStorage
function loadCart() {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add product to cart
function addToCart(productId) {
  const cart = loadCart();
  const existing = cart.find(item => item.productId === productId);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  
  saveCart(cart);
  updateCartCounter();
  
  // Show success message
  showNotification('Product added to cart!', 'success');
}

// Update cart counter in navigation
function updateCartCounter() {
  const cart = loadCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const counter = document.getElementById('cartCounter');
  if (counter) {
    counter.textContent = totalItems;
    counter.style.display = totalItems > 0 ? 'flex' : 'none';
  }
}

// Render cart items on cart page
function renderCartItems() {
  const cart = loadCart();
  const products = loadProducts();
  const cartContainer = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  
  if (!cartContainer) return;
  
  cartContainer.innerHTML = '';
  let total = 0;
  
  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="text-center py-8">
        <i data-feather="shopping-cart" class="w-16 h-16 mx-auto text-gray-400 mb-4"></i>
        <p class="text-gray-500 text-lg">Your cart is empty.</p>
        <a href="index.html" class="inline-block mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
          Continue Shopping
        </a>
      </div>
    `;
    totalEl.textContent = '$0.00';
    if (typeof feather !== 'undefined') feather.replace();
    return;
  }
  
  cart.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
      const subtotal = product.price * item.quantity;
      total += subtotal;
      
      const div = document.createElement('div');
      div.className = 'flex flex-col md:flex-row md:items-center bg-white p-4 rounded-lg shadow mb-4';
      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-cover rounded mr-4 mb-4 md:mb-0">
        <div class="flex-1">
          <h4 class="font-semibold text-lg">${product.name}</h4>
          <p class="text-gray-600">${product.category}</p>
          <p class="text-green-600 font-semibold">$${product.price.toFixed(2)}</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded" onclick="updateQuantity(${item.productId}, -1)">
            <i data-feather="minus" class="w-4 h-4"></i>
          </button>
          <span class="font-semibold px-3">${item.quantity}</span>
          <button class="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded" onclick="updateQuantity(${item.productId}, 1)">
            <i data-feather="plus" class="w-4 h-4"></i>
          </button>
          <button class="text-red-500 hover:text-red-700 ml-3" onclick="removeFromCart(${item.productId})">
            <i data-feather="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="text-right mt-2 md:mt-0 md:ml-4">
          <p class="font-semibold">$${subtotal.toFixed(2)}</p>
        </div>
      `;
      cartContainer.appendChild(div);
    }
  });
  
  totalEl.textContent = `$${total.toFixed(2)}`;
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Update item quantity in cart
function updateQuantity(productId, change) {
  const cart = loadCart();
  const item = cart.find(i => i.productId === productId);
  
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      return removeFromCart(productId);
    }
    saveCart(cart);
    renderCartItems();
    updateCartCounter();
  }
}

// Remove item from cart
function removeFromCart(productId) {
  let cart = loadCart();
  cart = cart.filter(item => item.productId !== productId);
  saveCart(cart);
  renderCartItems();
  updateCartCounter();
  showNotification('Item removed from cart', 'info');
}

// Clear entire cart
function clearCart() {
  if (confirm('Are you sure you want to clear your cart?')) {
    localStorage.removeItem(CART_KEY);
    renderCartItems();
    updateCartCounter();
    showNotification('Cart cleared', 'info');
  }
}

// Show notification
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 ${
    type === 'success' ? 'bg-green-500' : 
    type === 'error' ? 'bg-red-500' : 'bg-blue-500'
  }`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Initialize cart functionality
function initCart() {
  updateCartCounter();
  if (document.getElementById('cartItems')) {
    renderCartItems();
  }
}

// Make functions globally available
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.updateCartCounter = updateCartCounter;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initCart); 