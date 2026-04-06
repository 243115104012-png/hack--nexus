import toast from 'react-hot-toast';

// Token Management
export const tokenUtils = {
  getToken: () => localStorage.getItem('authToken'),
  setToken: (token: string) => localStorage.setItem('authToken', token),
  removeToken: () => localStorage.removeItem('authToken'),
  getRefreshToken: () => localStorage.getItem('refreshToken'),
  setRefreshToken: (token: string) => localStorage.setItem('refreshToken', token),
};

// Error Handler
export const handleApiError = (error: any) => {
  if (error.response) {
    const message = error.response.data?.message || 'An error occurred';
    toast.error(message);
    return message;
  } else if (error.request) {
    toast.error('Network error. Please check your connection.');
    return 'Network error';
  } else {
    toast.error(error.message || 'An unexpected error occurred');
    return error.message;
  }
};

// Success Handler
export const handleSuccess = (message: string = 'Operation successful') => {
  toast.success(message);
};

// Date Utilities
export const dateUtils = {
  formatDate: (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },

  formatDateTime: (date: string | Date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  daysRemaining: (endDate: string | Date) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  },

  formatDuration: (startDate: string | Date, endDate: string | Date) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end.getTime() - start.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    return `${hours} hours`;
  },
};

// Number Utilities
export const numberUtils = {
  formatScore: (score: number) => {
    return score.toFixed(2);
  },

  formatPercentage: (value: number, decimals = 0) => {
    return `${(value * 100).toFixed(decimals)}%`;
  },

  formatCurrency: (amount: number, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  },
};

// String Utilities
export const stringUtils = {
  truncate: (str: string, length: number) => {
    return str.length > length ? `${str.substring(0, length)}...` : str;
  },

  capitalize: (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  formatUsername: (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '_');
  },
};

// Validation Utilities
export const validationUtils = {
  isValidEmail: (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  isValidUrl: (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  isValidPassword: (password: string) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/.test(password);
  },

  isGithubUrl: (url: string) => {
    return url.includes('github.com');
  },
};

// Local Storage Helper
export const storageUtils = {
  getItem: <T,>(key: string, defaultValue?: T): T | null => {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue ?? null;
    try {
      return JSON.parse(item) as T;
    } catch {
      return item as unknown as T;
    }
  },

  setItem: (key: string, value: any) => {
    localStorage.setItem(
      key,
      typeof value === 'string' ? value : JSON.stringify(value)
    );
  },

  removeItem: (key: string) => {
    localStorage.removeItem(key);
  },

  clear: () => {
    localStorage.clear();
  },
};

// Array Utilities
export const arrayUtils = {
  unique: <T,>(arr: T[], key?: string) => {
    if (!key) return [...new Set(arr)];
    return arr.filter((item, index, self) => {
      return (
        index === self.findIndex((t) => (t as any)[key] === (item as any)[key])
      );
    });
  },

  groupBy: <T,>(arr: T[], key: string) => {
    return arr.reduce((acc, item) => {
      const groupKey = (item as any)[key];
      if (!acc[groupKey]) acc[groupKey] = [];
      acc[groupKey].push(item);
      return acc;
    }, {} as Record<string, T[]>);
  },

  sortBy: <T,>(arr: T[], key: string, order: 'asc' | 'desc' = 'asc') => {
    return [...arr].sort((a, b) => {
      const aVal = (a as any)[key];
      const bVal = (b as any)[key];
      const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return order === 'asc' ? comparison : -comparison;
    });
  },
};
