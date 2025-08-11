import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  onClick,
  padding = 'default',
  shadow = 'default'
}) => {
  const baseClasses = 'bg-slate-800 rounded-xl border border-slate-700';
  
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  };
  
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    default: 'shadow-xl',
    lg: 'shadow-2xl',
    xl: 'shadow-2xl'
  };
  
  const variantClasses = {
    default: '',
    elevated: 'shadow-2xl',
    bordered: 'border-2 border-blue-500',
    interactive: 'hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer'
  };
  
  const variantClass = variantClasses[variant] || variantClasses.default;
  const paddingClass = paddingClasses[padding] || paddingClasses.default;
  const shadowClass = shadowClasses[shadow] || shadowClasses.default;
  
  const classes = `${baseClasses} ${variantClass} ${paddingClass} ${shadowClass} ${className}`;
  
  const Component = onClick ? 'div' : 'div';
  
  return (
    <Component 
      className={classes}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </Component>
  );
};

export default Card; 