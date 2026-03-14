// Productivity Dashboard Application

// ============================================================================
// Storage Utility Module
// ============================================================================

const Storage = {
  /**
   * Retrieves and parses data from Local Storage
   * @param {string} key - Storage key
   * @returns {any|null} Parsed data or null if not found/error
   */
  get(key) {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return null;
      }
      return JSON.parse(item);
    } catch (error) {
      // Handle corrupted data by returning null and logging error
      console.error(`Storage.get error for key "${key}":`, error);
      // Clear corrupted data
      this.remove(key);
      return null;
    }
  },

  /**
   * Serializes and stores data in Local Storage
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   * @returns {boolean} True if successful, false otherwise
   */
  set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      // Handle quota exceeded and other storage errors
      if (error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded - unable to save data');
      } else {
        console.error(`Storage.set error for key "${key}":`, error);
      }
      return false;
    }
  },

  /**
   * Removes data from Local Storage
   * @param {string} key - Storage key
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Storage.remove error for key "${key}":`, error);
    }
  },

  /**
   * Clears all Local Storage data
   */
  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Storage.clear error:', error);
    }
  }
};

// ============================================================================
// Application Modules (to be implemented)
// ============================================================================

console.log('Productivity Dashboard loaded');
