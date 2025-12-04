import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  isSeniorMode?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isSeniorMode = false, 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "rounded-xl font-bold transition-all duration-200 flex items-center justify-center shadow-sm active:scale-95";
  
  const sizeStyles = isSeniorMode 
    ? "py-6 px-8 text-2xl" 
    : "py-3 px-6 text-lg";

  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 border-b-4 border-teal-800",
    secondary: "bg-white text-teal-800 border-2 border-teal-100 hover:bg-teal-50",
    danger: "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${sizeStyles} ${variants[variant]} ${widthStyle} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
