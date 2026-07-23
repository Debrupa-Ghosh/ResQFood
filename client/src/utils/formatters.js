export const formatDate = (date) => {
  if (!date) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(date));
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(new Date(date)).replace(',', ' at');
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now - past) / 1000);
  
  if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) return `${diffInDays} days ago`;
  
  return formatDate(date);
};

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US').format(num || 0);
};

export const formatWeight = (kg) => {
  return `${formatNumber(kg)} kg`;
};

export const formatPercentage = (value) => {
  return `${Number(value || 0).toFixed(1)}%`;
};

export const getExpiryTimeLeft = (expiryTime) => {
  if (!expiryTime) return '';
  const now = new Date();
  const expiry = new Date(expiryTime);
  const diffInMinutes = Math.floor((expiry - now) / (1000 * 60));
  
  if (diffInMinutes <= 0) return 'Expired';
  
  const hours = Math.floor(diffInMinutes / 60);
  const mins = diffInMinutes % 60;
  
  if (hours > 0) return `${hours}h ${mins}m remaining`;
  return `${mins}m remaining`;
};

export const truncateText = (text, maxLen = 50) => {
  if (!text) return '';
  return text.length > maxLen ? `${text.substring(0, maxLen)}...` : text;
};
