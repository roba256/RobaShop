// Recently viewed products functionality
const RECENTLY_VIEWED_KEY = 'recentlyViewed';
const MAX_RECENTLY_VIEWED = 8;

// Add product to recently viewed
function addToRecentlyViewed(productId) {
  let recentlyViewed = getRecentlyViewed();
  
  // Remove if already exists to avoid duplicates
  recentlyViewed = recentlyViewed.filter(id => id !== productId);
  
  // Add to beginning of array
  recentlyViewed.unshift(productId);
  
  // Keep only the most recent items
  if (recentlyViewed.length > MAX_RECENTLY_VIEWED) {
    recentlyViewed = recentlyViewed.slice(0, MAX_RECENTLY_VIEWED);
  }
  
  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(recentlyViewed));
}

// Get recently viewed products
function getRecentlyViewed() {
  const data = localStorage.getItem(RECENTLY_VIEWED_KEY);
  return data ? JSON.parse(data) : [];
}

// Render recently viewed section
function renderRecentlyViewed() {
  const recentlyViewedIds = getRecentlyViewed();
  const products = loadProducts(); // Assumes loadProducts is available
  const container = document.getElementById('recentlyViewedList');
  
  if (!container || recentlyViewedIds.length === 0) {
    if (container) {
      container.innerHTML = `
        <div class="text-center py-8">
          <i data-feather="clock" class="w-12 h-12 mx-auto text-gray-400 mb-3"></i>
          <p class="text-gray-500">No recently viewed products</p>
        </div>
      `;
      if (typeof feather !== 'undefined') feather.replace();
    }
    return;
  }
  
  const recentlyViewedProducts = recentlyViewedIds
    .map(id => products.find(p => p.id === id))
    .filter(product => product); // Remove any null/undefined products
  
  container.innerHTML = '';
  
  recentlyViewedProducts.forEach(product => {
    const div = document.createElement('div');
    div.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 min-w-[200px]';
    div.innerHTML = `
      <div class="relative">
        <img src="${product.image}" alt="${product.name}" class="w-full h-32 object-cover rounded-lg mb-3">
        <button onclick="toggleWishlist(${product.id})" class="wishlist-btn absolute top-2 right-2 p-1 rounded-full bg-white dark:bg-gray-700 shadow-md text-gray-400 hover:text-red-500 transition-colors" data-product-id="${product.id}">
          <i data-feather="heart" class="w-4 h-4"></i>
        </button>
      </div>
      <h4 class="font-semibold text-gray-800 dark:text-white text-sm mb-1 truncate">${product.name}</h4>
      <p class="text-green-600 font-bold text-lg mb-2">$${product.price.toFixed(2)}</p>
      <div class="flex gap-1">
        <button onclick="addToCart(${product.id})" class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold transition-colors">
          Add to Cart
        </button>
        <a href="product.html?id=${product.id}" class="bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 rounded text-xs font-semibold transition-colors">
          View
        </a>
      </div>
    `;
    container.appendChild(div);
  });
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
  
  // Initialize wishlist UI for these products
  if (typeof initWishlistUI === 'function') {
    initWishlistUI();
  }
}

// Clear recently viewed
function clearRecentlyViewed() {
  localStorage.removeItem(RECENTLY_VIEWED_KEY);
  renderRecentlyViewed();
  showNotification('Recently viewed cleared', 'info');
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
window.addToRecentlyViewed = addToRecentlyViewed;
window.getRecentlyViewed = getRecentlyViewed;
window.renderRecentlyViewed = renderRecentlyViewed;
window.clearRecentlyViewed = clearRecentlyViewed;

// Initialize recently viewed on page load
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('recentlyViewedList')) {
    renderRecentlyViewed();
  }
}); 