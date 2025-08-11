// Theme management for dark/light mode
const THEME_KEY = 'theme';

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(savedTheme);
  updateThemeToggle(savedTheme);
}

// Apply theme to document
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  localStorage.setItem(THEME_KEY, theme);
}

// Toggle between light and dark mode
function toggleTheme() {
  const currentTheme = localStorage.getItem(THEME_KEY) || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
  updateThemeToggle(newTheme);
  showNotification(`Switched to ${newTheme} mode`, 'info');
}

// Update theme toggle button appearance
function updateThemeToggle(theme) {
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    const icon = toggleBtn.querySelector('i');
    const text = toggleBtn.querySelector('.theme-text');
    
    if (theme === 'dark') {
      icon.setAttribute('data-feather', 'sun');
      if (text) text.textContent = 'Light';
      toggleBtn.title = 'Switch to light mode';
    } else {
      icon.setAttribute('data-feather', 'moon');
      if (text) text.textContent = 'Dark';
      toggleBtn.title = 'Switch to dark mode';
    }
    
    if (typeof feather !== 'undefined') {
      feather.replace();
    }
  }
}

// Show notification (if available)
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
window.toggleTheme = toggleTheme;
window.initTheme = initTheme;

// Auto-initialize theme when script loads
document.addEventListener('DOMContentLoaded', initTheme); 