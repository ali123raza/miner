// Format currency values
export const formatCurrency = (value, currency = 'USD') => {
  if (value === null || value === undefined) return '0.00';
  
  const num = parseFloat(value);
  if (isNaN(num)) return '0.00';
  
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8
  });
};

// Format crypto values
export const formatCrypto = (value, decimals = 8) => {
  if (value === null || value === undefined) return '0.00000000';
  
  const num = parseFloat(value);
  if (isNaN(num)) return '0.00000000';
  
  return num.toFixed(decimals);
};

// Format date
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Format relative time
export const formatRelativeTime = (date) => {
  if (!date) return '';
  
  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 30) return `${diffDays}d ago`;
  
  return formatDate(date);
};

// Truncate text
export const truncate = (text, length = 50) => {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

// Truncate wallet address
export const truncateAddress = (address) => {
  if (!address) return '';
  if (address.length <= 13) return address;
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

// Copy to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
};

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    active: 'success',
    completed: 'success',
    approved: 'success',
    pending: 'warning',
    processing: 'warning',
    rejected: 'error',
    failed: 'error',
    cancelled: 'error',
    suspended: 'error'
  };
  
  return colors[status?.toLowerCase()] || 'primary';
};

// Get transaction type color
export const getTransactionTypeColor = (type) => {
  const colors = {
    deposit: 'success',
    earning: 'success',
    referral_commission: 'success',
    withdrawal: 'warning',
    investment: 'primary'
  };
  
  return colors[type?.toLowerCase()] || 'primary';
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate password strength
export const validatePassword = (password) => {
  const result = {
    isValid: false,
    strength: 'weak',
    message: ''
  };
  
  if (password.length < 8) {
    result.message = 'Password must be at least 8 characters';
    return result;
  }
  
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const strength = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
  
  if (strength < 2) {
    result.strength = 'weak';
    result.message = 'Weak password';
  } else if (strength < 3) {
    result.strength = 'medium';
    result.message = 'Medium strength';
    result.isValid = true;
  } else {
    result.strength = 'strong';
    result.message = 'Strong password';
    result.isValid = true;
  }
  
  return result;
};

// Calculate ROI
export const calculateROI = (amount, rate, days) => {
  const dailyReturn = (parseFloat(amount) * parseFloat(rate)) / 100;
  const totalReturn = dailyReturn * parseInt(days);
  return totalReturn.toFixed(2);
};

// Get crypto icon color
export const getCryptoColor = (currency) => {
  const colors = {
    BTC: '#f7931a',
    ETH: '#627eea',
    USDT: '#26a17b'
  };
  
  return colors[currency?.toUpperCase()] || '#6366f1';
};
