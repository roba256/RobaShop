// Wishlist functionality
const WISHLIST_KEY = 'wishlist';

// Load wishlist from localStorage
function loadWishlist() {
  const data = localStorage.getItem(WISHLIST_KEY);
  return data ? JSON.parse(data) : [];
}

// Save wishlist to localStorage
function saveWishlist(wishlist) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
}

// Add product to wishlist
function addToWishlist(productId) {
  const wishlist = loadWishlist();
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
    saveWishlist(wishlist);
    updateWishlistUI(productId, true);
    updateWishlistCounter();
    showNotification('Added to wishlist!', 'success');
  }
}

// Remove product from wishlist
function removeFromWishlist(productId) {
  let wishlist = loadWishlist();
  wishlist = wishlist.filter(id => id !== productId);
  saveWishlist(wishlist);
  updateWishlistUI(productId, false);
  updateWishlistCounter();
  showNotification('Removed from wishlist', 'info');
}

// Toggle product in wishlist
function toggleWishlist(productId) {
  const wishlist = loadWishlist();
  if (wishlist.includes(productId)) {
    removeFromWishlist(productId);
  } else {
    addToWishlist(productId);
  }
}

// Check if product is in wishlist
function isInWishlist(productId) {
  const wishlist = loadWishlist();
  return wishlist.includes(productId);
}

// Update wishlist UI (heart icon)
function updateWishlistUI(productId, isWishlisted) {
  const heartBtns = document.querySelectorAll(`[data-product-id="${productId}"] .wishlist-btn`);
  heartBtns.forEach(btn => {
    const icon = btn.querySelector('i');
    if (isWishlisted) {
      btn.classList.add('text-red-500');
      btn.classList.remove('text-gray-400');
      icon.setAttribute('data-feather', 'heart');
      btn.title = 'Remove from wishlist';
    } else {
      btn.classList.remove('text-red-500');
      btn.classList.add('text-gray-400');
      icon.setAttribute('data-feather', 'heart');
      btn.title = 'Add to wishlist';
    }
  });
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Update wishlist counter in navigation
function updateWishlistCounter() {
  const wishlist = loadWishlist();
  const counter = document.getElementById('wishlistCounter');
  if (counter) {
    counter.textContent = wishlist.length;
    counter.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }
}

// Initialize wishlist UI for all products on page
function initWishlistUI() {
  const wishlist = loadWishlist();
  wishlist.forEach(productId => {
    updateWishlistUI(productId, true);
  });
  updateWishlistCounter();
}

// Render wishlist page
function renderWishlistPage() {
  const wishlist = loadWishlist();
  const products = loadProducts(); // Assumes loadProducts is available
  const wishlistContainer = document.getElementById('wishlistItems');
  
  if (!wishlistContainer) return;
  
  wishlistContainer.innerHTML = '';
  
  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `
      <div class="text-center py-16">
        <i data-feather="heart" class="w-16 h-16 mx-auto text-gray-400 mb-4"></i>
        <h3 class="text-xl font-semibold text-gray-600 mb-2">Your wishlist is empty</h3>
        <p class="text-gray-500 mb-6">Start adding products you love!</p>
        <a href="index.html" class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
          Browse Products
        </a>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
    return;
  }
  
  const wishlistProducts = products.filter(product => wishlist.includes(product.id));
  
  wishlistProducts.forEach(product => {
    const div = document.createElement('div');
    div.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col md:flex-row gap-4';
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="w-full md:w-32 h-32 object-cover rounded-lg">
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">${product.name}</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-2">${product.category}</p>
        <p class="text-2xl font-bold text-green-600 mb-4">$${product.price.toFixed(2)}</p>
        <div class="flex gap-2">
          <button onclick="addToCart(${product.id})" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center transition-colors">
            <i data-feather="shopping-cart" class="w-4 h-4 mr-2"></i>
            Add to Cart
          </button>
          <a href="product.html?id=${product.id}" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center transition-colors">
            <i data-feather="eye" class="w-4 h-4 mr-2"></i>
            View Details
          </a>
          <button onclick="removeFromWishlist(${product.id})" class="text-red-500 hover:text-red-700 px-4 py-2 rounded-lg font-semibold flex items-center transition-colors">
            <i data-feather="trash-2" class="w-4 h-4 mr-2"></i>
            Remove
          </button>
        </div>
      </div>
    `;
    wishlistContainer.appendChild(div);
  });
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Show notification
function showNotification(message, type = 'info') {
  // Try to use the main notification function if available
  if (typeof window.showNotification === 'function') {
    window.showNotification(message, type);
  } else {
    // Fallback notification
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 transition-all ${
      type === 'success' ? 'bg-green-500' : 
      type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }
}

// Make functions globally available
window.addToWishlist = addToWishlist;
window.removeFromWishlist = removeFromWishlist;
window.toggleWishlist = toggleWishlist;
window.isInWishlist = isInWishlist;
window.updateWishlistCounter = updateWishlistCounter;
window.renderWishlistPage = renderWishlistPage;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initWishlistUI();
  if (document.getElementById('wishlistItems')) {
    renderWishlistPage();
  }
}); 