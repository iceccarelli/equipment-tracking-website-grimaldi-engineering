// service-worker.js
const CACHE_NAME = 'equipment-tracker-cache-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/js/main.chunk.js',
  '/static/js/vendors~main.chunk.js',
  '/static/js/runtime-main.js',
  '/static/css/main.chunk.css',
  '/manifest.json',
  '/favicon.ico',
  '/logo192.png',
  '/logo512.png'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(STATIC_ASSETS);
      })
  );
  // Activate new service worker immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
          return null;
        })
      );
    })
  );
  // Claim clients immediately
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // For HTML pages - network first, then cache
  if (event.request.headers.get('accept').includes('text/html')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Clone the response
          const responseToCache = response.clone();
          
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });
            
          return response;
        })
        .catch(() => {
          return caches.match(event.request);
        })
    );
    return;
  }

  // For other assets - cache first, then network
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        
        // Clone the request
        const fetchRequest = event.request.clone();
        
        return fetch(fetchRequest)
          .then((response) => {
            // Check if valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clone the response
            const responseToCache = response.clone();
            
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });
              
            return response;
          });
      })
  );
});

// Handle background sync for offline data
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-equipment-data') {
    event.waitUntil(syncEquipmentData());
  }
  
  if (event.tag === 'sync-maintenance-data') {
    event.waitUntil(syncMaintenanceData());
  }
});

// Function to sync equipment data
const syncEquipmentData = async () => {
  try {
    const dataToSync = await getDataFromIndexedDB('equipment-sync-store');
    
    if (dataToSync && dataToSync.length > 0) {
      // Send data to server
      const response = await fetch('/api/equipment/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSync)
      });
      
      if (response.ok) {
        // Clear synced data
        await clearSyncedDataFromIndexedDB('equipment-sync-store');
      }
    }
  } catch (error) {
    console.error('Error syncing equipment data:', error);
  }
};

// Function to sync maintenance data
const syncMaintenanceData = async () => {
  try {
    const dataToSync = await getDataFromIndexedDB('maintenance-sync-store');
    
    if (dataToSync && dataToSync.length > 0) {
      // Send data to server
      const response = await fetch('/api/maintenance/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSync)
      });
      
      if (response.ok) {
        // Clear synced data
        await clearSyncedDataFromIndexedDB('maintenance-sync-store');
      }
    }
  } catch (error) {
    console.error('Error syncing maintenance data:', error);
  }
};

// Helper function to get data from IndexedDB
const getDataFromIndexedDB = (storeName) => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('equipment-tracker-db', 1);
    
    request.onerror = (event) => {
      reject('Error opening IndexedDB');
    };
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const getAllRequest = store.getAll();
      
      getAllRequest.onsuccess = () => {
        resolve(getAllRequest.result);
      };
      
      getAllRequest.onerror = () => {
        reject('Error getting data from IndexedDB');
      };
    };
  });
};

// Helper function to clear synced data from IndexedDB
const clearSyncedDataFromIndexedDB = (storeName) => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('equipment-tracker-db', 1);
    
    request.onerror = (event) => {
      reject('Error opening IndexedDB');
    };
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const clearRequest = store.clear();
      
      clearRequest.onsuccess = () => {
        resolve();
      };
      
      clearRequest.onerror = () => {
        reject('Error clearing data from IndexedDB');
      };
    };
  });
};
