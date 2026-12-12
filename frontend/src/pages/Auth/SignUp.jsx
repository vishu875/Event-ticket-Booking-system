import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { graphqlRequest } from '../../utils/axiosInstance';
import { REGISTER_QUERY } from "../../services/authQuery";
import Input from "../../components/Input";
import LazyLoading, { SkeletonLoader, DefaultLoadingSpinner } from "../../components/LazyLoading";
import { parseError } from '../../utils/helper';

const SignUp = () => {
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await graphqlRequest(
                REGISTER_QUERY,
                {
                    userInput: {
                        fullName: formData.fullName,
                        email: formData.email,
                        password: formData.password
                    }
                }
            );
            if (res.errors) throw new Error(res.errors[0].message);
            if (!res?.data?.register?._id) throw new Error("Registration failed, please try again.");

            navigate("/login");
        } catch (err) {
            setError(err.message || parseError(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="max-w-xl w-full space-y-8">
                <LazyLoading
                    fallback={
                        <div className="bg-white p-8 rounded-xl shadow-2xl">
                            <SkeletonLoader lines={8} showAvatar={false} />
                            <div className="mt-6">
                                <DefaultLoadingSpinner size="medium" color="green" />
                            </div>
                        </div>
                    }
                    threshold={0.1}
                    rootMargin="50px"
                >
                    {/* SignUp Form */}
                    <form className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-2xl" onSubmit={handleSubmit}>
                        <LazyLoading
                            fallback={<SkeletonLoader lines={4} showAvatar={false} />}
                            threshold={0.2}
                        >
                            <div className="space-y-5">
                                {/* Full Name Field */}
                                <LazyLoading
                                    fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                                    threshold={0.2}
                                >
                                    <Input
                                        id="fullName"
                                        name="fullName"
                                        type="text"
                                        label="Full Name"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        icon={<User className="h-5 w-5" />}
                                        required
                                    />
                                </LazyLoading>

                                {/* Email Field */}
                                <LazyLoading
                                    fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                                    threshold={0.2}
                                >
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        label="Email Address"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        icon={<Mail className="h-5 w-5" />}
                                        required
                                    />
                                </LazyLoading>

                                {/* Password Field */}
                                <LazyLoading
                                    fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                                    threshold={0.3}
                                >
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            label="Password"
                                            placeholder="Enter your password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            icon={<Lock className="h-5 w-5" />}
                                            required
                                            className="pr-10"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((p) => !p)}
                                            className="absolute top-3 right-0 mt-8 mr-3"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-5 w-5 text-gray-400" />
                                            ) : (
                                                <Eye className="h-5 w-5 text-gray-400" />
                                            )}
                                        </button>
                                    </div>
                                </LazyLoading>

                                {/* Confirm Password Field */}
                                <LazyLoading
                                    fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                                    threshold={0.3}
                                >
                                    <div className="relative">
                                        <Input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            label="Confirm Password"
                                            placeholder="Re-enter your password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            icon={<Lock className="h-5 w-5" />}
                                            required
                                            className="pr-10"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword((p) => !p)}
                                            className="absolute top-3 right-0 mt-8 mr-3"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff className="h-5 w-5 text-gray-400" />
                                            ) : (
                                                <Eye className="h-5 w-5 text-gray-400" />
                                            )}
                                        </button>
                                    </div>
                                </LazyLoading>
                            </div>
                        </LazyLoading>

                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-6" />}
                            threshold={0.4}
                        >
                            <div className="flex items-center">
                                <input
                                    id="terms"
                                    name="terms"
                                    type="checkbox"
                                    required
                                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                />
                                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                                    I agree to the{' '}
                                    <a href="#" className="text-green-600 hover:text-green-500">
                                        Terms of Service
                                    </a>{' '}
                                    and{' '}
                                    <a href="#" className="text-green-600 hover:text-green-500">
                                        Privacy Policy
                                    </a>
                                </label>
                            </div>
                        </LazyLoading>

                        {error && (
                            <LazyLoading threshold={0}>
                                <p className="text-red-500 text-xs">{error}</p>
                            </LazyLoading>
                        )}

                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                            threshold={0.4}
                        >
                            <div>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {isLoading ? (
                                        <div className="flex items-center">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Creating account
                                        </div>
                                    ) : (
                                        'Create account'
                                    )}
                                </button>
                            </div>
                        </LazyLoading>

                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-6 text-center" />}
                            threshold={0.5}
                        >
                            <div className="text-center">
                                <span className="text-gray-600">Already have an account? </span>
                                <Link
                                    to="/login"
                                    className="font-medium text-green-600 hover:text-green-500 transition duration-150 ease-in-out"
                                >
                                    Sign in
                                </Link>
                            </div>
                        </LazyLoading>
                    </form>
                </LazyLoading>
            </div>
        </div>
    );
};

export default SignUp;