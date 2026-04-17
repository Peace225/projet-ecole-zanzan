import React from 'react';

interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}) => {
  const baseStyle = {
    fontFamily: 'Montserrat, sans-serif',
    fontWeight: 600,
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: 'none',
    letterSpacing: '0.5px',
  };

  const variants = {
    primary: { backgroundColor: '#0A192F', color: '#FFFFFF', boxShadow: '0 4px 14px 0 rgba(10, 25, 47, 0.39)' },
    secondary: { backgroundColor: '#D4AF37', color: '#FFFFFF', boxShadow: '0 4px 14px 0 rgba(212, 175, 55, 0.39)' },
    outline: { backgroundColor: 'transparent', color: '#0A192F', border: '2px solid #0A192F' }
  };

  const sizes = {
    sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
    md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    lg: { padding: '1rem 2.5rem', fontSize: '1.125rem' }
  };

  return (
    <button 
      style={{ ...baseStyle, ...variants[variant], ...sizes[size] }} 
      {...props}
    >
      {children}
    </button>
  );
};