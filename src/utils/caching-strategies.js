// Register service worker for caching and offline support
export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js')
        .then(registration => {
          console.log('ServiceWorker registration successful with scope: ', registration.scope);
        })
        .catch(error => {
          console.error('ServiceWorker registration failed: ', error);
        });
    });
  }
};

// Function to preload critical resources
export const preloadCriticalResources = () => {
  // Preload important images
  const imagesToPreload = [
    '/logo192.png',
    '/static/images/hero-bg-small.jpg'
  ];
  
  imagesToPreload.forEach(imageUrl => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = imageUrl;
    document.head.appendChild(link);
  });
  
  // Preload critical CSS
  const cssToPreload = [
    '/static/css/main.chunk.css'
  ];
  
  cssToPreload.forEach(cssUrl => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = cssUrl;
    document.head.appendChild(link);
  });
};

// Function to prefetch likely-to-be-used resources
export const prefetchResources = () => {
  // Only prefetch if network is not metered (to save data)
  if (navigator.connection && navigator.connection.saveData) {
    console.log('Data-saving mode enabled, skipping prefetch');
    return;
  }
  
  // Prefetch likely routes based on current page
  const currentPath = window.location.pathname;
  
  if (currentPath === '/' || currentPath === '/login') {
    // If on landing or login page, prefetch dashboard
    prefetchRoute('/dashboard');
  } else if (currentPath === '/dashboard') {
    // If on dashboard, prefetch equipment and maintenance
    prefetchRoute('/equipment');
    prefetchRoute('/maintenance');
  } else if (currentPath.startsWith('/equipment')) {
    // If on equipment page, prefetch equipment details
    prefetchRoute('/equipment/details');
  }
};

// Helper function to prefetch a route
const prefetchRoute = (route) => {
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = route;
  document.head.appendChild(link);
};

// Function to implement HTTP caching headers
export const setupCacheHeaders = () => {
  // This would typically be done on the server side
  // Here we're documenting the recommended cache headers
  
  /*
  Server-side cache headers should be set as follows:
  
  For static assets (JS, CSS, images):
  Cache-Control: public, max-age=31536000, immutable
  
  For HTML documents:
  Cache-Control: public, max-age=0, must-revalidate
  
  For API responses:
  Cache-Control: private, max-age=3600
  Vary: Authorization
  
  For frequently changing data:
  Cache-Control: private, max-age=60
  */
  
  console.log('Cache headers should be configured on the server');
};

// Function to implement memory caching for expensive calculations
export const memoize = (fn) => {
  const cache = new Map();
  
  return (...args) => {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn(...args);
    cache.set(key, result);
    
    // Limit cache size to prevent memory leaks
    if (cache.size > 100) {
      // Remove oldest entry
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
    
    return result;
  };
};

// Initialize all caching strategies
export const initializeCaching = () => {
  registerServiceWorker();
  preloadCriticalResources();
  
  // Delay prefetching to not compete with critical resources
  setTimeout(prefetchResources, 3000);
  
  // Setup cache headers (server-side implementation required)
  setupCacheHeaders();
};
