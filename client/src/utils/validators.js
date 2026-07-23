export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) || 'Invalid email format';
};

export const validatePassword = (password) => {
  return (password && password.length >= 6) || 'Password must be at least 6 characters';
};

export const validatePhone = (phone) => {
  const re = /^\+?[\d\s-]{10,}$/;
  return re.test(phone) || 'Invalid phone number format';
};

export const validateRequired = (value) => {
  return (value !== undefined && value !== null && value !== '') || 'This field is required';
};
