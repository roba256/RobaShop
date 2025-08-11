// Product details and reviews functionality
const productId = new URLSearchParams(window.location.search).get('id');
const PRODUCTS_KEY = 'products';
const REVIEWS_KEY = 'reviews_' + productId;

// Load product from localStorage
function loadProduct() {
  const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];
  return products.find(p => p.id == productId);
}

// Load reviews from localStorage
function loadReviews() {
  return JSON.parse(localStorage.getItem(REVIEWS_KEY)) || [];
}

// Save reviews to localStorage
function saveReviews(reviews) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
}

// Load products (for cart functionality)
function loadProducts() {
  const data = localStorage.getItem(PRODUCTS_KEY);
  return data ? JSON.parse(data) : [];
}

// Load cart
function loadCart() {
  const data = localStorage.getItem('cart');
  return data ? JSON.parse(data) : [];
}

// Save cart
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Add to cart from product page
function addToCart(productId) {
  const cart = loadCart();
  const existing = cart.find(item => item.productId === productId);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  
  saveCart(cart);
  showNotification('Product added to cart!', 'success');
  updateCartCounter();
}

// Update cart counter
function updateCartCounter() {
  const cart = loadCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const counter = document.getElementById('cartCounter');
  if (counter) {
    counter.textContent = totalItems;
    counter.style.display = totalItems > 0 ? 'flex' : 'none';
  }
}

// Render product details
function renderProduct(product) {
  const productDetails = document.getElementById('productDetails');
  const avgRating = calculateAverageRating();
  const reviewCount = loadReviews().length;
  const isWishlisted = typeof isInWishlist === 'function' ? isInWishlist(product.id) : false;
  
  // Use product images array if available, fallback to single image
  const images = product.images || [product.image];
  const mainImage = images[0];
  
  productDetails.innerHTML = `
    <div class="flex flex-col lg:flex-row gap-8">
      <div class="lg:w-1/2">
        <div class="relative">
          <img id="mainProductImage" src="${mainImage}" alt="${product.name}" class="w-full rounded-lg object-cover cursor-pointer" onclick="openImageGallery(0)">
          ${images.length > 1 ? `
            <button class="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all" onclick="openImageGallery(0)">
              <i data-feather="maximize" class="w-5 h-5"></i>
            </button>
          ` : ''}
        </div>
        
        ${images.length > 1 ? `
          <div class="flex gap-2 mt-4 overflow-x-auto">
            ${images.map((img, index) => `
              <img src="${img}" alt="${product.name} ${index + 1}" 
                   class="w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${index === 0 ? 'border-blue-500' : 'border-gray-200 dark:border-gray-600'} hover:border-blue-500 transition-colors"
                   onclick="changeMainImage('${img}', ${index})">
            `).join('')}
          </div>
        ` : ''}
      </div>
      
      <div class="lg:w-1/2">
        <div class="flex items-start justify-between mb-4">
          <h1 class="text-3xl font-bold text-gray-800 dark:text-white">${product.name}</h1>
          <button onclick="toggleWishlist(${product.id})" class="wishlist-btn p-2 rounded-full ${isWishlisted ? 'text-red-500 bg-red-50 dark:bg-red-900/20' : 'text-gray-400 bg-gray-100 dark:bg-gray-700'} hover:text-red-500 transition-colors" data-product-id="${product.id}">
            <i data-feather="heart" class="w-6 h-6"></i>
          </button>
        </div>
        
        <div class="flex items-center mb-4">
          <div class="flex text-yellow-400 mr-2">
            ${generateStarRating(avgRating)}
          </div>
          <span class="text-gray-600 dark:text-gray-300">(${reviewCount} reviews)</span>
        </div>
        
        <p class="text-gray-700 dark:text-gray-300 mb-4">
          <i data-feather="tag" class="w-4 h-4 inline mr-1"></i>
          Category: <span class="font-semibold">${product.category}</span>
        </p>
        
        ${product.description ? `
          <p class="text-gray-600 dark:text-gray-400 mb-4">${product.description}</p>
        ` : ''}
        
        <p class="text-3xl text-green-600 font-bold mb-6">$${product.price.toFixed(2)}</p>
        
        <div class="flex flex-col sm:flex-row gap-4">
          <button onclick="addToCart(${product.id})" class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center">
            <i data-feather="shopping-cart" class="w-5 h-5 mr-2"></i>
            Add to Cart
          </button>
          <a href="cart.html" class="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center">
            <i data-feather="eye" class="w-5 h-5 mr-2"></i>
            View Cart
          </a>
        </div>
      </div>
    </div>
  `;
  
  // Store images globally for gallery
  window.currentProductImages = images;
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Generate star rating HTML
function generateStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let starsHTML = '';
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      starsHTML += '<i data-feather="star" class="w-5 h-5 fill-current"></i>';
    } else if (i === fullStars && hasHalfStar) {
      starsHTML += '<i data-feather="star" class="w-5 h-5 fill-current opacity-50"></i>';
    } else {
      starsHTML += '<i data-feather="star" class="w-5 h-5 text-gray-300"></i>';
    }
  }
  
  return starsHTML;
}

// Calculate average rating
function calculateAverageRating() {
  const reviews = loadReviews();
  if (reviews.length === 0) return 0;
  
  const sum = reviews.reduce((total, review) => total + review.rating, 0);
  return sum / reviews.length;
}

// Render reviews
function renderReviews(reviews) {
  const reviewList = document.getElementById('reviewList');
  
  reviewList.innerHTML = '';
  
  if (reviews.length === 0) {
    reviewList.innerHTML = `
      <div class="text-center py-8">
        <i data-feather="message-circle" class="w-12 h-12 mx-auto text-gray-400 mb-4"></i>
        <p class="text-gray-500">No reviews yet. Be the first to review this product!</p>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
    return;
  }
  
  reviews.forEach((review, index) => {
    const div = document.createElement('div');
    div.className = 'bg-white p-6 rounded-lg shadow-md mb-4';
    div.innerHTML = `
      <div class="flex justify-between items-start mb-3">
        <div class="flex items-center">
          <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
            ${review.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 class="font-semibold">${review.name}</h4>
            <div class="flex text-yellow-400">
              ${generateStarRating(review.rating)}
            </div>
          </div>
        </div>
        <small class="text-gray-500">${review.date || 'Recently'}</small>
      </div>
      <p class="text-gray-700 leading-relaxed">${review.text}</p>
    `;
    reviewList.appendChild(div);
  });
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Add new review
function addReview(reviewData) {
  const reviews = loadReviews();
  const newReview = {
    ...reviewData,
    date: new Date().toLocaleDateString(),
    id: Date.now()
  };
  
  reviews.unshift(newReview); // Add to beginning
  saveReviews(reviews);
  renderReviews(reviews);
  
  // Update product rating display
  const product = loadProduct();
  if (product) {
    renderProduct(product);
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

// Initialize product page
function initProductPage() {
  const product = loadProduct();
  
  if (product) {
    // Add to recently viewed
    if (typeof addToRecentlyViewed === 'function') {
      addToRecentlyViewed(product.id);
    }
    
    renderProduct(product);
    renderReviews(loadReviews());
    updateCartCounter();
    
    // Set up review form
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
      reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('reviewerName').value;
        const rating = parseInt(document.getElementById('reviewRating').value);
        const text = document.getElementById('reviewText').value;
        
        if (!name || !rating || !text) {
          showNotification('Please fill in all fields', 'error');
          return;
        }
        
        addReview({ name, rating, text });
        reviewForm.reset();
        showNotification('Review added successfully!', 'success');
      });
    }
  } else {
    document.getElementById('productDetails').innerHTML = `
      <div class="text-center py-8">
        <i data-feather="alert-circle" class="w-16 h-16 mx-auto text-red-400 mb-4"></i>
        <p class="text-red-500 text-lg">Product not found.</p>
        <a href="index.html" class="inline-block mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
          Back to Products
        </a>
      </div>
    `;
    if (typeof feather !== 'undefined') feather.replace();
  }
}

// Change main product image
function changeMainImage(imageSrc, index) {
  const mainImage = document.getElementById('mainProductImage');
  if (mainImage) {
    mainImage.src = imageSrc;
  }
  
  // Update thumbnail borders
  const thumbnails = document.querySelectorAll('.lg\\:w-1\\/2 img[onclick*="changeMainImage"]');
  thumbnails.forEach((thumb, i) => {
    if (i === index) {
      thumb.className = thumb.className.replace('border-gray-200 dark:border-gray-600', 'border-blue-500');
    } else {
      thumb.className = thumb.className.replace('border-blue-500', 'border-gray-200 dark:border-gray-600');
    }
  });
}

// Open image gallery modal
function openImageGallery(startIndex = 0) {
  const images = window.currentProductImages || [];
  if (images.length === 0) return;
  
  // Create modal
  const modal = document.createElement('div');
  modal.id = 'imageGalleryModal';
  modal.className = 'fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="relative max-w-4xl max-h-full">
      <button onclick="closeImageGallery()" class="absolute top-4 right-4 text-white hover:text-gray-300 z-10">
        <i data-feather="x" class="w-8 h-8"></i>
      </button>
      
      <div class="relative">
        <img id="galleryMainImage" src="${images[startIndex]}" alt="Product Image" class="max-w-full max-h-[80vh] object-contain rounded-lg">
        
        ${images.length > 1 ? `
          <button onclick="previousImage()" class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70">
            <i data-feather="chevron-left" class="w-6 h-6"></i>
          </button>
          <button onclick="nextImage()" class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70">
            <i data-feather="chevron-right" class="w-6 h-6"></i>
          </button>
        ` : ''}
      </div>
      
      ${images.length > 1 ? `
        <div class="flex justify-center gap-2 mt-4 overflow-x-auto">
          ${images.map((img, index) => `
            <img src="${img}" alt="Thumbnail ${index + 1}" 
                 class="w-16 h-16 object-cover rounded cursor-pointer border-2 ${index === startIndex ? 'border-white' : 'border-gray-400'} hover:border-white transition-colors"
                 onclick="setGalleryImage(${index})">
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
  
  document.body.appendChild(modal);
  window.currentGalleryIndex = startIndex;
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
  
  // Prevent body scroll
  document.body.style.overflow = 'hidden';
}

// Close image gallery
function closeImageGallery() {
  const modal = document.getElementById('imageGalleryModal');
  if (modal) {
    modal.remove();
  }
  document.body.style.overflow = '';
}

// Set gallery image by index
function setGalleryImage(index) {
  const images = window.currentProductImages || [];
  const galleryImage = document.getElementById('galleryMainImage');
  
  if (galleryImage && images[index]) {
    galleryImage.src = images[index];
    window.currentGalleryIndex = index;
    
    // Update thumbnail borders
    const thumbnails = document.querySelectorAll('#imageGalleryModal img[onclick*="setGalleryImage"]');
    thumbnails.forEach((thumb, i) => {
      if (i === index) {
        thumb.className = thumb.className.replace('border-gray-400', 'border-white');
      } else {
        thumb.className = thumb.className.replace('border-white', 'border-gray-400');
      }
    });
  }
}

// Previous image in gallery
function previousImage() {
  const images = window.currentProductImages || [];
  const currentIndex = window.currentGalleryIndex || 0;
  const newIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
  setGalleryImage(newIndex);
}

// Next image in gallery
function nextImage() {
  const images = window.currentProductImages || [];
  const currentIndex = window.currentGalleryIndex || 0;
  const newIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
  setGalleryImage(newIndex);
}

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
  if (document.getElementById('imageGalleryModal')) {
    switch(e.key) {
      case 'Escape':
        closeImageGallery();
        break;
      case 'ArrowLeft':
        previousImage();
        break;
      case 'ArrowRight':
        nextImage();
        break;
    }
  }
});

// Make functions globally available
window.addToCart = addToCart;
window.changeMainImage = changeMainImage;
window.openImageGallery = openImageGallery;
window.closeImageGallery = closeImageGallery;
window.setGalleryImage = setGalleryImage;
window.previousImage = previousImage;
window.nextImage = nextImage;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initProductPage); 