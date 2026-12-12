import { forwardRef } from 'react';

const Input = forwardRef(({
    type = 'text',
    label,
    placeholder,
    value,
    onChange,
    onBlur,
    onFocus,
    error,
    disabled = false,
    required = false,
    className = '',
    labelClassName = '',
    errorClassName = '',
    id,
    name,
    autoComplete,
    maxLength,
    minLength,
    pattern,
    min,
    max,
    step,
    rows,
    cols,
    readOnly = false,
    size = 'medium',
    variant = 'default',
    icon,
    iconPosition = 'left',
    ...props
}, ref) => {
    const inputId = id || name || `input-${Math.random().toString(36).substr(2, 9)}`;

    // Base classes for different sizes
    const sizeClasses = {
        small: 'px-3 py-2 text-sm',
        medium: 'px-4 py-3 text-base',
        large: 'px-5 py-4 text-lg'
    };

    // Base classes for different variants
    const variantClasses = {
        default: 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
        success: 'border-green-300 focus:border-green-500 focus:ring-green-500',
        warning: 'border-yellow-300 focus:border-yellow-500 focus:ring-yellow-500',
        error: 'border-red-300 focus:border-red-500 focus:ring-red-500'
    };

    // Determine the variant based on error state
    const currentVariant = error ? 'error' : variant;

    // Base input classes
    const baseInputClasses = `
    w-full
    rounded-lg
    border
    bg-white
    transition-colors
    duration-200
    focus:outline-none
    focus:ring-2
    focus:ring-opacity-50
    disabled:bg-gray-100
    disabled:cursor-not-allowed
    disabled:opacity-60
    ${sizeClasses[size]}
    ${variantClasses[currentVariant]}
    ${icon ? (iconPosition === 'left' ? 'pl-10' : 'pr-10') : ''}
    ${className}
  `;

    const InputComponent = type === 'textarea' ? 'textarea' : 'input';

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={inputId}
                    className={`block text-sm font-medium text-gray-700 mb-2 ${labelClassName}`}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative">
                {icon && iconPosition === 'left' && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400 text-sm">
                            {icon}
                        </span>
                    </div>
                )}

                <InputComponent
                    ref={ref}
                    id={inputId}
                    name={name}
                    type={type !== 'textarea' ? type : undefined}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    onFocus={onFocus}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    readOnly={readOnly}
                    autoComplete={autoComplete}
                    maxLength={maxLength}
                    minLength={minLength}
                    pattern={pattern}
                    min={min}
                    max={max}
                    step={step}
                    rows={type === 'textarea' ? rows : undefined}
                    cols={type === 'textarea' ? cols : undefined}
                    className={baseInputClasses}
                    {...props}
                />

                {icon && iconPosition === 'right' && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <span className="text-gray-400 text-sm">
                            {icon}
                        </span>
                    </div>
                )}
            </div>

            {error && (
                <p className={`mt-2 text-sm text-red-600 ${errorClassName}`}>
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
