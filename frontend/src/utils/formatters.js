/**
 * Utility functions for formatting numbers, currency, and dates
 * Following Indian numbering system (Lakhs/Crores)
 */

/**
 * Format number in Indian numbering system with proper comma placement
 * @param {Number} num - Number to format
 * @returns {String} - Formatted string (e.g., 1,72,133)
 */
export const formatIndianNumber = (num) => {
  if (!num && num !== 0) return '—';
  const n = Number(num);
  if (Number.isNaN(n)) return '—';
  
  const numStr = Math.abs(n).toString();
  const [integerPart, decimalPart] = numStr.split('.');
  
  // Indian numbering: First comma after 3 digits from right, then every 2 digits
  let formatted = '';
  const len = integerPart.length;
  
  if (len <= 3) {
    formatted = integerPart;
  } else {
    // Last 3 digits
    formatted = integerPart.slice(-3);
    let remaining = integerPart.slice(0, -3);
    
    // Add commas every 2 digits from right
    while (remaining.length > 0) {
      if (remaining.length <= 2) {
        formatted = remaining + ',' + formatted;
        remaining = '';
      } else {
        formatted = remaining.slice(-2) + ',' + formatted;
        remaining = remaining.slice(0, -2);
      }
    }
  }
  
  // Add decimal part if exists
  if (decimalPart) {
    formatted += '.' + decimalPart;
  }
  
  // Add negative sign if needed
  return n < 0 ? '-' + formatted : formatted;
};

/**
 * Format crores with proper decimal handling and Indian formatting
 * @param {Number} crores - Amount in crores
 * @param {Boolean} showSymbol - Whether to show ₹ symbol (default: true)
 * @returns {String} - Formatted string (e.g., ₹366.54 Cr or ₹77 Cr)
 */
export const formatCrores = (crores, showSymbol = true) => {
  if (!crores && crores !== 0) return '—';
  const n = Number(crores);
  if (Number.isNaN(n)) return '—';
  
  // Check if it's a whole number
  const isWhole = n % 1 === 0;
  
  // Format the number
  const formatted = isWhole ? 
    formatIndianNumber(n) : 
    formatIndianNumber(n.toFixed(2));
  
  const symbol = showSymbol ? '₹' : '';
  return `${symbol}${formatted} Cr`;
};

/**
 * Format lakhs with proper decimal handling
 * @param {Number} lakhs - Amount in lakhs
 * @param {Boolean} showSymbol - Whether to show ₹ symbol (default: true)
 * @returns {String} - Formatted string
 */
export const formatLakhs = (lakhs, showSymbol = true) => {
  if (!lakhs && lakhs !== 0) return '—';
  const n = Number(lakhs);
  if (Number.isNaN(n)) return '—';
  
  const isWhole = n % 1 === 0;
  const formatted = isWhole ? 
    formatIndianNumber(n) : 
    formatIndianNumber(n.toFixed(2));
  
  const symbol = showSymbol ? '₹' : '';
  return `${symbol}${formatted} Lakh${n !== 1 ? 's' : ''}`;
};

/**
 * Format currency in rupees with Indian numbering
 * @param {Number} amount - Amount in rupees
 * @param {Boolean} showSymbol - Whether to show ₹ symbol (default: true)
 * @returns {String} - Formatted string (e.g., ₹21,293)
 */
export const formatRupees = (amount, showSymbol = true) => {
  if (!amount && amount !== 0) return '—';
  const n = Number(amount);
  if (Number.isNaN(n)) return '—';
  
  const isWhole = n % 1 === 0;
  const formatted = isWhole ? 
    formatIndianNumber(n) : 
    formatIndianNumber(n.toFixed(2));
  
  const symbol = showSymbol ? '₹' : '';
  return `${symbol}${formatted}`;
};

/**
 * Parse and format fiscal year
 * @param {String} fy - Fiscal year (e.g., "2023-24" or "2024")
 * @returns {String} - Formatted fiscal year (e.g., "FY 2023-24")
 */
export const formatFiscalYear = (fy) => {
  if (!fy) return '—';
  const fyStr = String(fy).trim();
  
  // Already has FY prefix
  if (fyStr.toLowerCase().startsWith('fy')) {
    return fyStr;
  }
  
  return `FY ${fyStr}`;
};

/**
 * Smart currency formatter - automatically chooses crores/lakhs/rupees
 * @param {Number} amount - Amount in rupees
 * @returns {String} - Formatted string with appropriate unit
 */
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '—';
  const n = Number(amount);
  if (Number.isNaN(n)) return '—';
  
  const absAmount = Math.abs(n);
  
  if (absAmount >= 10000000) {
    // 1 crore or more
    return formatCrores(n / 10000000);
  } else if (absAmount >= 100000) {
    // 1 lakh or more
    return formatLakhs(n / 100000);
  } else {
    // Less than 1 lakh
    return formatRupees(n);
  }
};

/**
 * Format date in Indian format (DD/MM/YYYY)
 * @param {Date|String} date - Date object or string
 * @returns {String} - Formatted date
 */
export const formatDate = (date) => {
  if (!date) return '—';
  
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return '—';
  
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  
  return `${day}/${month}/${year}`;
};

/**
 * Format percentage
 * @param {Number} num - Number to format as percentage
 * @param {Number} decimals - Number of decimal places (default: 1)
 * @returns {String} - Formatted percentage
 */
export const formatPercentage = (num, decimals = 1) => {
  if (!num && num !== 0) return '—';
  const n = Number(num);
  if (Number.isNaN(n)) return '—';
  
  return `${n.toFixed(decimals)}%`;
};

/**
 * Format phone number in Indian format
 * @param {String} phone - Phone number
 * @returns {String} - Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '—';
  
  const cleaned = String(phone).replace(/\D/g, '');
  
  // +91-11-26192360
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+91-${cleaned.slice(2, 4)}-${cleaned.slice(4)}`;
  }
  
  // 011-26192360
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
  }
  
  // 10 digit mobile
  if (cleaned.length === 10) {
    return `+91-${cleaned}`;
  }
  
  return phone;
};
