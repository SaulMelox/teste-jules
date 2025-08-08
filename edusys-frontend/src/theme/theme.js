const shared = {
  spacing: {
    xs: '8px',
    sm: '16px',
    md: '24px',
    lg: '32px',
    xl: '48px',
  },
  typography: {
    h1: '2.5rem',
    h2: '2rem',
    h3: '1.75rem',
    h4: '1.5rem',
    body: '1rem',
    caption: '0.875rem',
  },
};

export const lightTheme = {
  ...shared,
  colors: {
    primary: '#007BFF', // Modern educational blue
    secondary: '#6C757D', // Complementary secondary color
    background: '#F8F9FA',
    text: '#212529',
    card: '#FFFFFF',
    border: '#DEE2E6',
    success: '#28A745',
    danger: '#DC3545',
    warning: '#FFC107',
  },
};

export const darkTheme = {
  ...shared,
  colors: {
    primary: '#007BFF',
    secondary: '#6C757D',
    background: '#121212',
    text: '#E9ECEF',
    card: '#1E1E1E',
    border: '#343A40',
    success: '#28A745',
    danger: '#DC3545',
    warning: '#FFC107',
  },
};
