import React from 'react';

const Input = ({
    label,
    id,
    type = 'text',
    error,
    className = '',
    containerClassName = '',
    ...props
}) => {
    return (
        <div className={`w-full ${containerClassName}`}>
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-surface-700 mb-1.5">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={id}
                    type={type}
                    className={`
            appearance-none block w-full px-3 py-2 
            border border-surface-300 rounded-lg shadow-sm 
            placeholder-surface-400 
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 
            disabled:bg-surface-100 disabled:text-surface-500
            transition-colors duration-200
            ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : ''}
            ${className}
          `}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-1 text-sm text-red-600" id={`${id}-error`}>
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
