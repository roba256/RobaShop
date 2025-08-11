// Main functionality for product rendering, filtering, and cart integration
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

// Show notification
function showNotification(message, type = 'info') {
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
  }, 3000);
}

// Render products with enhanced layout
function renderProducts(products) {
  const list = document.getElementById('productList');
  
  if (!list) return;
  
  list.innerHTML = '';
  
  if (products.length === 0) {
    list.innerHTML = `
      <div class="col-span-full text-center py-8">
        <i data-feather="search" class="w-16 h-16 mx-auto text-gray-400 mb-4"></i>
        <p class="text-gray-500 text-lg">No products found matching your criteria.</p>
        <button onclick="clearFilters()" class="mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
          Clear Filters
        </button>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
    return;
  }
  
  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-4';
    div.setAttribute('data-product-id', product.id);
    
    const isWishlisted = typeof isInWishlist === 'function' ? isInWishlist(product.id) : false;
    
    div.innerHTML = `
      <div class="relative">
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover rounded-lg mb-3">
        <span class="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
          ${product.category}
        </span>
        <button onclick="toggleWishlist(${product.id})" class="wishlist-btn absolute top-2 right-2 p-1 rounded-full bg-white dark:bg-gray-700 shadow-md ${isWishlisted ? 'text-red-500' : 'text-gray-400'} hover:text-red-500 transition-colors">
          <i data-feather="heart" class="w-5 h-5"></i>
        </button>
      </div>
      <h3 class="text-lg font-bold mb-2 text-gray-800 dark:text-white">${product.name}</h3>
      <p class="text-2xl text-green-600 font-bold mb-4">$${product.price.toFixed(2)}</p>
      <div class="flex gap-2">
        <button onclick="addToCart(${product.id})" class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center justify-center transition-colors">
          <i data-feather="shopping-cart" class="w-4 h-4 mr-2"></i>
          Add to Cart
        </button>
        <a href="product.html?id=${product.id}" class="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold flex items-center justify-center transition-colors">
          <i data-feather="eye" class="w-4 h-4"></i>
        </a>
      </div>
    `;
    list.appendChild(div);
  });
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Populate category filter dropdown
function populateCategoryFilter(products) {
  const select = document.getElementById('categoryFilter');
  if (!select) return;
  
  const categories = Array.from(new Set(products.map(p => p.category)));
  
  // Clear existing options except the first "All Categories" option
  select.innerHTML = '<option value="">All Categories</option>';
  
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

// Enhanced filtering function
function applyFilters() {
  const selectedCategory = document.getElementById('categoryFilter')?.value || '';
  const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const minPrice = parseFloat(document.getElementById('minPrice')?.value) || 0;
  const maxPrice = parseFloat(document.getElementById('maxPrice')?.value) || Infinity;
  
  const allProducts = loadProducts();
  
  let filtered = allProducts.filter(product => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    
    return matchesCategory && matchesSearch && matchesPrice;
  });
  
  // Update results count
  updateResultsCount(filtered.length, allProducts.length);
  
  renderProducts(filtered);
}

// Update results count display
function updateResultsCount(filteredCount, totalCount) {
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    resultsCount.textContent = `Showing ${filteredCount} of ${totalCount} products`;
  }
}

// Clear all filters
function clearFilters() {
  const categoryFilter = document.getElementById('categoryFilter');
  const searchInput = document.getElementById('searchInput');
  const minPrice = document.getElementById('minPrice');
  const maxPrice = document.getElementById('maxPrice');
  
  if (categoryFilter) categoryFilter.value = '';
  if (searchInput) searchInput.value = '';
  if (minPrice) minPrice.value = '';
  if (maxPrice) maxPrice.value = '';
  
  applyFilters();
}

// Sort products (respects current filters)
function sortProducts(criterion) {
  // Get current filter values
  const selectedCategory = document.getElementById('categoryFilter')?.value || '';
  const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const minPrice = parseFloat(document.getElementById('minPrice')?.value) || 0;
  const maxPrice = parseFloat(document.getElementById('maxPrice')?.value) || Infinity;
  
  const allProducts = loadProducts();
  
  // First apply filters
  let filtered = allProducts.filter(product => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    
    return matchesCategory && matchesSearch && matchesPrice;
  });
  
  // Then apply sorting
  switch (criterion) {
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'category':
      filtered.sort((a, b) => a.category.localeCompare(b.category));
      break;
    default:
      // Default order - no additional sorting
      break;
  }
  
  // Update results count and render
  updateResultsCount(filtered.length, allProducts.length);
  renderProducts(filtered);
}

// Initialize main page
function initMainPage() {
  const allProducts = loadProducts();
  
  // Initialize filters
  populateCategoryFilter(allProducts);
  updateResultsCount(allProducts.length, allProducts.length);
  renderProducts(allProducts);
  updateCartCounter();
  
  // Set up event listeners
  const applyFiltersBtn = document.getElementById('applyFilters');
  const clearFiltersBtn = document.getElementById('clearFilters');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  
  if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', applyFilters);
  }
  
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', clearFilters);
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', debounce(applyFilters, 300));
  }
  
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => sortProducts(e.target.value));
  }
  
  // Apply filters on filter changes
  const filterInputs = document.querySelectorAll('#categoryFilter, #minPrice, #maxPrice');
  filterInputs.forEach(input => {
    input.addEventListener('change', applyFilters);
  });
}

// Debounce function for search input
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Make functions globally available
window.addToCart = addToCart;
window.clearFilters = clearFilters;
window.sortProducts = sortProducts;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('productList')) {
    initMainPage();
  }
});