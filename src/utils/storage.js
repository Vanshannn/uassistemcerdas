// LocalStorage utility untuk menyimpan preferensi user
export const storage = {
  // Save data
  save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  // Get data
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  // Remove data
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  // Clear all
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// User preferences
export const userPreferences = {
  get() {
    return storage.get('userPreferences', {
      favoriteCategories: [],
      speechRate: 1.0,
      speechPitch: 1.0,
      speechVolume: 1.0,
      preferredVoice: null,
      autoPlay: false,
      theme: 'dark'
    });
  },

  save(prefs) {
    return storage.save('userPreferences', prefs);
  },

  update(updates) {
    const current = this.get();
    return this.save({ ...current, ...updates });
  }
};

// Quote history
export const quoteHistory = {
  get() {
    return storage.get('quoteHistory', []);
  },

  add(quote, category) {
    const history = this.get();
    const newEntry = {
      quote,
      category,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    history.unshift(newEntry);
    // Keep only last 50 entries
    if (history.length > 50) {
      history.pop();
    }
    return storage.save('quoteHistory', history);
  },

  clear() {
    return storage.save('quoteHistory', []);
  }
};

// Daily quote tracking
export const dailyQuote = {
  getToday() {
    const today = new Date().toDateString();
    return storage.get('dailyQuote', { date: null, quote: null });
  },

  setToday(quote, category) {
    const today = new Date().toDateString();
    return storage.save('dailyQuote', {
      date: today,
      quote,
      category
    });
  },

  isTodaySet() {
    const saved = this.getToday();
    const today = new Date().toDateString();
    return saved.date === today;
  }
};

