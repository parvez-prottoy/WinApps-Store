// Validate name (should not be empty and should have at least 3 characters)
export const validateName = (name) => {
  if (!name || name.trim().length < 3) {
    return "Name must be at least 3 characters long.";
  }
  return null;
};

// Validate email (should be a valid email format)
export const validateEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    return "Please enter a valid email address.";
  }
  return null;
};

// Validate password (must have uppercase, lowercase, and at least 6 characters)
export const validatePassword = (password) => {
  if (!password) {
    return "Password is required.";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  return null;
};

// Validate confirm password (should match the password)
export const validateConfirmPassword = (password, confirmPassword) => {
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }
  return null;
};
