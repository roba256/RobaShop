// Admin functionality for product CRUD operations
const STORAGE_KEY = 'products';

let editingProductId = null;

// Load products from localStorage
function loadProducts() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Save products to localStorage
function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Initialize with sample data if empty
function initializeSampleData() {
  const products = loadProducts();
  if (products.length === 0) {
    const sampleProducts = [
      {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=300&fit=crop"
        ],
        description: "Premium wireless headphones with noise cancellation and superior sound quality."
      },
      {
        id: 2,
        name: "Running Shoes",
        price: 79.99,
        category: "Sports",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        images: [
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=300&fit=crop"
        ],
        description: "Comfortable and durable running shoes designed for performance and style."
      },
      {
        id: 3,
        name: "Coffee Mug",
        price: 15.99,
        category: "Home",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
        images: [
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1572119006778-4b2f4c5bf15a?w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop"
        ],
        description: "Elegant ceramic coffee mug perfect for your morning brew. Dishwasher safe."
      }
    ];
    saveProducts(sampleProducts);
  }
}

// Render admin products table
function renderAdminProducts() {
  const products = loadProducts();
  const productTable = document.getElementById('adminProductTable');
  
  productTable.innerHTML = '';
  products.forEach(product => {
    const row = document.createElement('tr');
    const images = product.images || [product.image];
    const imageCount = images.length;
    
    row.innerHTML = `
      <td class="border border-gray-200 dark:border-gray-600 px-4 py-3 text-gray-800 dark:text-gray-200">${product.id}</td>
      <td class="border border-gray-200 dark:border-gray-600 px-4 py-3 font-medium text-gray-800 dark:text-gray-200">${product.name}</td>
      <td class="border border-gray-200 dark:border-gray-600 px-4 py-3 text-green-600 font-semibold">$${product.price.toFixed(2)}</td>
      <td class="border border-gray-200 dark:border-gray-600 px-4 py-3 text-gray-800 dark:text-gray-200">${product.category}</td>
      <td class="border border-gray-200 dark:border-gray-600 px-4 py-3">
        <div class="flex items-center gap-2">
          <img src="${images[0]}" alt="${product.name}" class="w-12 h-12 object-cover rounded border">
          <span class="text-sm text-gray-600 dark:text-gray-400">${imageCount} image${imageCount !== 1 ? 's' : ''}</span>
        </div>
      </td>
      <td class="border border-gray-200 dark:border-gray-600 px-4 py-3">
        <button class="text-blue-500 mr-3 hover:text-blue-700 inline-flex items-center" onclick="editProduct(${product.id})">
          <i data-feather="edit" class="w-4 h-4 mr-1"></i> Edit
        </button>
        <button class="text-red-500 hover:text-red-700 inline-flex items-center" onclick="deleteProduct(${product.id})">
          <i data-feather="trash-2" class="w-4 h-4 mr-1"></i> Delete
        </button>
      </td>
    `;
    productTable.appendChild(row);
  });
  
  // Replace feather icons
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Add new product
function addProduct(productData) {
  const products = loadProducts();
  const newProduct = {
    id: Date.now(),
    ...productData
  };
  products.push(newProduct);
  saveProducts(products);
  renderAdminProducts();
}

// Update existing product
function updateProduct(id, productData) {
  const products = loadProducts();
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...productData };
    saveProducts(products);
    renderAdminProducts();
  }
}

// Edit product (populate form for editing)
function editProduct(id) {
  const products = loadProducts();
  const product = products.find(p => p.id === id);
  if (product) {
    editingProductId = id;
    
    // Populate form fields
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productCategory').value = product.category;
    
    // Handle description if field exists
    const descriptionField = document.getElementById('productDescription');
    if (descriptionField) {
      descriptionField.value = product.description || '';
    }
    
    // Set image URLs (supports both old single image and new multiple images)
    const images = product.images || [product.image];
    setImageUrls(images);
    
    // Update form title and button text
    document.getElementById('formTitle').textContent = 'Edit Product';
    document.querySelector('#adminForm button[type="submit"]').textContent = 'Update Product';
    
    // Add cancel button if not exists
    if (!document.getElementById('cancelEdit')) {
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.id = 'cancelEdit';
      cancelBtn.className = 'bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg ml-2 transition-colors';
      cancelBtn.textContent = 'Cancel';
      cancelBtn.onclick = cancelEdit;
      document.querySelector('#adminForm .md\\:col-span-2').appendChild(cancelBtn);
    }
  }
}

// Reset image inputs to default state
function resetImageInputs() {
  const imageInputsContainer = document.getElementById('imageInputs');
  imageInputsContainer.innerHTML = `
    <div class="image-input-group flex gap-2">
      <input type="url" name="productImage" placeholder="Main image URL (required)" 
             class="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" required>
      <button type="button" onclick="addImageInput()" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition-colors">
        <i data-feather="plus" class="w-4 h-4"></i>
      </button>
    </div>
  `;
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Cancel edit mode
function cancelEdit() {
  editingProductId = null;
  document.getElementById('adminForm').reset();
  document.getElementById('formTitle').textContent = 'Add New Product';
  document.querySelector('#adminForm button[type="submit"]').textContent = 'Add Product';
  
  // Reset image inputs
  resetImageInputs();
  
  const cancelBtn = document.getElementById('cancelEdit');
  if (cancelBtn) {
    cancelBtn.remove();
  }
}

// Delete product
function deleteProduct(id) {
  if (confirm('Are you sure you want to delete this product?')) {
    let products = loadProducts();
    products = products.filter(p => p.id !== id);
    saveProducts(products);
    renderAdminProducts();
  }
}

// Add new image input field
function addImageInput() {
  const imageInputs = document.getElementById('imageInputs');
  const inputCount = imageInputs.querySelectorAll('.image-input-group').length;
  
  // Limit to 5 images maximum
  if (inputCount >= 5) {
    showNotification('Maximum 5 images allowed per product', 'error');
    return;
  }
  
  const newInputGroup = document.createElement('div');
  newInputGroup.className = 'image-input-group flex gap-2';
  newInputGroup.innerHTML = `
    <input type="url" name="productImage" placeholder="Additional image URL (optional)" 
           class="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
    <button type="button" onclick="removeImageInput(this)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition-colors">
      <i data-feather="minus" class="w-4 h-4"></i>
    </button>
  `;
  
  imageInputs.appendChild(newInputGroup);
  
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
}

// Remove image input field
function removeImageInput(button) {
  const inputGroup = button.closest('.image-input-group');
  const imageInputs = document.getElementById('imageInputs');
  
  // Don't allow removing the first (main) image input
  if (imageInputs.children.length > 1) {
    inputGroup.remove();
  } else {
    showNotification('At least one image is required', 'error');
  }
}

// Get all image URLs from form
function getImageUrls() {
  const imageInputs = document.querySelectorAll('input[name="productImage"]');
  const images = [];
  
  imageInputs.forEach(input => {
    if (input.value.trim()) {
      images.push(input.value.trim());
    }
  });
  
  return images;
}

// Set image URLs in form (for editing)
function setImageUrls(images) {
  const imageInputsContainer = document.getElementById('imageInputs');
  
  // Clear existing inputs
  imageInputsContainer.innerHTML = '';
  
  // Add inputs for each image
  images.forEach((imageUrl, index) => {
    const inputGroup = document.createElement('div');
    inputGroup.className = 'image-input-group flex gap-2';
    
    const isFirst = index === 0;
    const placeholder = isFirst ? 'Main image URL (required)' : 'Additional image URL (optional)';
    const required = isFirst ? 'required' : '';
    
    inputGroup.innerHTML = `
      <input type="url" name="productImage" value="${imageUrl}" placeholder="${placeholder}" 
             class="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" ${required}>
      ${isFirst ? `
        <button type="button" onclick="addImageInput()" class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition-colors">
          <i data-feather="plus" class="w-4 h-4"></i>
        </button>
      ` : `
        <button type="button" onclick="removeImageInput(this)" class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition-colors">
          <i data-feather="minus" class="w-4 h-4"></i>
        </button>
      `}
    `;
    
    imageInputsContainer.appendChild(inputGroup);
  });
  
  if (typeof feather !== 'undefined') {
    feather.replace();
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

// Form submission handler
function handleFormSubmit(e) {
  e.preventDefault();
  
  const images = getImageUrls();
  
  if (images.length === 0) {
    showNotification('At least one image is required', 'error');
    return;
  }
  
  const productData = {
    name: document.getElementById('productName').value,
    price: parseFloat(document.getElementById('productPrice').value),
    category: document.getElementById('productCategory').value,
    image: images[0], // First image as main image
    images: images,   // All images for gallery
    description: document.getElementById('productDescription')?.value || ''
  };
  
  if (editingProductId) {
    updateProduct(editingProductId, productData);
    cancelEdit();
    showNotification('Product updated successfully!', 'success');
  } else {
    addProduct(productData);
    document.getElementById('adminForm').reset();
    // Reset to single image input
    resetImageInputs();
    showNotification('Product added successfully!', 'success');
  }
}

// Initialize admin panel
function initAdmin() {
  initializeSampleData();
  renderAdminProducts();
  
  const form = document.getElementById('adminForm');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
}

// Make functions globally available
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.cancelEdit = cancelEdit;
window.addImageInput = addImageInput;
window.removeImageInput = removeImageInput;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initAdmin); 