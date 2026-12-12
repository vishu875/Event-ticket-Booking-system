import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { useLazyLoading } from '../hooks/useLazyLoading';

// LazyImage Component with Intersection Observer
export const LazyImage = ({
    src,
    alt,
    className = '',
    placeholder = null,
    blurPlaceholder = true,
    fadeIn = true,
    threshold = 0.1,
    rootMargin = '50px',
    onLoad = () => { },
    onError = () => { }
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const [hasError, setHasError] = useState(false);
    const imgRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            {
                threshold,
                rootMargin
            }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    const handleImageLoad = () => {
        setIsLoaded(true);
        onLoad();
    };

    const handleImageError = () => {
        setHasError(true);
        onError();
    };

    return (
        <div ref={imgRef} className={`relative overflow-hidden ${className}`}>
            {/* Placeholder */}
            {!isLoaded && !hasError && (
                <div className={`absolute inset-0 ${blurPlaceholder ? 'bg-gray-200 animate-pulse' : ''} flex items-center justify-center`}>
                    {placeholder || (
                        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    )}
                </div>
            )}

            {/* Error state */}
            {hasError && (
                <div className="absolute inset-0 bg-gray-100 flex items-center justify-center text-gray-500">
                    <EyeOff className="w-8 h-8" />
                </div>
            )}

            {/* Actual image */}
            {isInView && (
                <img
                    src={src}
                    alt={alt}
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    className={`
            ${fadeIn ? 'transition-opacity duration-500' : ''}
            ${isLoaded ? 'opacity-100' : 'opacity-0'}
            w-full h-full object-cover
          `}
                />
            )}
        </div>
    );
};

// LazyComponent wrapper for code splitting
export const LazyComponent = ({
    importFunc,
    fallback = <DefaultLoadingSpinner />,
    errorFallback = <ErrorFallback />,
    delay = 200
}) => {
    const LazyLoadedComponent = lazy(importFunc);

    return (
        <Suspense fallback={<DelayedFallback fallback={fallback} delay={delay} />}>
            <ErrorBoundary fallback={errorFallback}>
                <LazyLoadedComponent />
            </ErrorBoundary>
        </Suspense>
    );
};

// Delayed fallback to prevent flashing
const DelayedFallback = ({ fallback, delay }) => {
    const [showFallback, setShowFallback] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowFallback(true), delay);
        return () => clearTimeout(timer);
    }, [delay]);

    return showFallback ? fallback : null;
};

// Error Boundary Component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('LazyComponent Error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }

        return this.props.children;
    }
}

// Loading Spinner Variants
export const DefaultLoadingSpinner = ({ size = 'medium', color = 'blue' }) => {
    const sizeClasses = {
        small: 'w-4 h-4',
        medium: 'w-8 h-8',
        large: 'w-12 h-12'
    };

    const colorClasses = {
        blue: 'border-blue-200 border-t-blue-600',
        green: 'border-green-200 border-t-green-600',
        red: 'border-red-200 border-t-red-600',
        purple: 'border-purple-200 border-t-purple-600'
    };

    return (
        <div className="flex items-center justify-center p-4">
            <div className={`
        ${sizeClasses[size]} 
        border-4 ${colorClasses[color]} 
        rounded-full animate-spin
      `}></div>
        </div>
    );
};

export const PulseLoadingSpinner = ({ text = 'Loading...', color = 'blue' }) => {
    const colorClasses = {
        blue: 'text-blue-600',
        green: 'text-green-600',
        red: 'text-red-600',
        purple: 'text-purple-600'
    };

    return (
        <div className="flex flex-col items-center justify-center p-8">
            <Loader2 className={`w-8 h-8 ${colorClasses[color]} animate-spin mb-4`} />
            <p className={`${colorClasses[color]} animate-pulse font-medium`}>{text}</p>
        </div>
    );
};

export const SkeletonLoader = ({
    lines = 3,
    className = '',
    showAvatar = false,
    animate = true
}) => {
    return (
        <div className={`space-y-3 ${className}`}>
            {showAvatar && (
                <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gray-300 rounded-full ${animate ? 'animate-pulse' : ''}`}></div>
                    <div className="space-y-2 flex-1">
                        <div className={`h-4 bg-gray-300 rounded w-1/4 ${animate ? 'animate-pulse' : ''}`}></div>
                        <div className={`h-3 bg-gray-300 rounded w-1/6 ${animate ? 'animate-pulse' : ''}`}></div>
                    </div>
                </div>
            )}

            {Array.from({ length: lines }).map((_, index) => (
                <div key={index} className="space-y-2">
                    <div className={`h-4 bg-gray-300 rounded ${animate ? 'animate-pulse' : ''}`} style={{
                        width: `${Math.random() * 40 + 60}%`
                    }}></div>
                </div>
            ))}
        </div>
    );
};

export const DotLoadingSpinner = ({ color = 'blue', size = 'medium' }) => {
    const sizeClasses = {
        small: 'w-2 h-2',
        medium: 'w-3 h-3',
        large: 'w-4 h-4'
    };

    const colorClasses = {
        blue: 'bg-blue-600',
        green: 'bg-green-600',
        red: 'bg-red-600',
        purple: 'bg-purple-600'
    };

    return (
        <div className="flex items-center justify-center p-4">
            <div className="flex space-x-1">
                {[0, 1, 2].map((index) => (
                    <div
                        key={index}
                        className={`
              ${sizeClasses[size]} 
              ${colorClasses[color]} 
              rounded-full animate-bounce
            `}
                        style={{
                            animationDelay: `${index * 0.1}s`,
                            animationDuration: '0.6s'
                        }}
                    ></div>
                ))}
            </div>
        </div>
    );
};

// Error Fallback Component
const ErrorFallback = ({ retry }) => (
    <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <EyeOff className="w-8 h-8 text-red-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load</h3>
        <p className="text-gray-600 mb-4">Something went wrong while loading this content.</p>
        {retry && (
            <button
                onClick={retry}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
                Try Again
            </button>
        )}
    </div>
);

// Main LazyLoading Component
const LazyLoading = ({
    children,
    fallback = <DefaultLoadingSpinner />,
    threshold = 0.1,
    rootMargin = '50px',
    className = ''
}) => {
    const [elementRef, isInView] = useLazyLoading(threshold, rootMargin);

    return (
        <div ref={elementRef} className={className}>
            {isInView ? children : fallback}
        </div>
    );
};

export default LazyLoading;