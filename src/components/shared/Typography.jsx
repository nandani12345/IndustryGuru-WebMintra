import React from 'react';
import { TYPOGRAPHY } from '../../config/typography';

const Typography = ({ 
  variant = 'body', 
  as: Component = 'p', 
  className = '', 
  children, 
  ...props 
}) => {
  const typeClass = TYPOGRAPHY.styles[variant] || 'text-body';
  
  return (
    <Component 
      className={`${typeClass} ${className}`} 
      {...props}
    >
      {children}
    </Component>
  );
};

// Predefined components for common use cases
export const Heading = ({ level = 1, children, className = '', ...props }) => {
  const Component = `h${level}`;
  const variant = `h${level}`;
  
  return (
    <Typography 
      variant={variant} 
      as={Component} 
      className={className} 
      {...props}
    >
      {children}
    </Typography>
  );
};

export const Text = ({ children, className = '', ...props }) => (
  <Typography variant="body" className={className} {...props}>
    {children}
  </Typography>
);

export const Caption = ({ children, className = '', ...props }) => (
  <Typography variant="caption" as="span" className={className} {...props}>
    {children}
  </Typography>
);

export const Subtitle = ({ children, className = '', ...props }) => (
  <Typography variant="subtitle" className={className} {...props}>
    {children}
  </Typography>
);

export default Typography;