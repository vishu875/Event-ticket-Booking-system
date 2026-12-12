import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { graphqlRequest } from "../../utils/axiosInstance";
import { UserContext } from "../../context/UserContext";
import { LOGIN_QUERY } from "../../services/authQuery";
import Input from "../../components/Input";
import LazyLoading, { SkeletonLoader, DefaultLoadingSpinner } from "../../components/LazyLoading";
import { parseError } from "../../utils/helper";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleChange = ({ target: { name, value } }) =>
        setFormData((prev) => ({ ...prev, [name]: value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await graphqlRequest(
                LOGIN_QUERY,
                {
                    loginInput: {
                        email: formData.email,
                        password: formData.password
                    }
                }
            );
            if (res.errors) throw new Error(res.errors[0].message);

            const { token, userId } = res.data.login;
            if (!token) throw new Error("Login failed, please try again.");

            localStorage.setItem("token", token);
            localStorage.setItem("userId", userId);
            updateUser({ id: userId, email: formData.email });
            navigate("/home");
        } catch (err) {
            setError(err.message || parseError(err));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-2 py-12">
            <div className="max-w-xl w-full">
                <LazyLoading
                    fallback={
                        <div className="bg-white p-8 rounded-xl shadow-2xl">
                            <SkeletonLoader lines={6} showAvatar={false} />
                            <div className="mt-6">
                                <DefaultLoadingSpinner size="medium" color="green" />
                            </div>
                        </div>
                    }
                    threshold={0.1}
                    rootMargin="50px"
                >
                    <form
                        className="mt-8 space-y-6 bg-white p-8 rounded-xl shadow-2xl"
                        onSubmit={handleSubmit}
                    >
                        <LazyLoading
                            fallback={<SkeletonLoader lines={2} showAvatar={false} />}
                            threshold={0.2}
                        >
                            <div className="space-y-5">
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

                                <LazyLoading
                                    fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                                    threshold={0.2}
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
                            </div>
                        </LazyLoading>

                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-6" />}
                            threshold={0.3}
                        >
                            <div className="flex justify-between items-center">
                                <label className="flex items-center text-sm">
                                    <input type="checkbox" className="mr-2" /> Remember me
                                </label>
                                <a href="#" className="text-sm text-green-600 hover:text-green-500">
                                    Forgot password?
                                </a>
                            </div>
                        </LazyLoading>

                        {error && (
                            <LazyLoading threshold={0}>
                                <p className="text-red-500 text-xs">{error}</p>
                            </LazyLoading>
                        )}

                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-12" />}
                            threshold={0.3}
                        >
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3 rounded-lg text-white bg-green-600 hover:bg-green-700 disabled:opacity-50"
                            >
                                {isLoading ? "Signing in..." : "Sign in"}
                            </button>
                        </LazyLoading>

                        <LazyLoading
                            fallback={<SkeletonLoader lines={1} showAvatar={false} className="h-6 text-center" />}
                            threshold={0.4}
                        >
                            <p className="text-center text-gray-600">
                                Don't have an account?{" "}
                                <Link to="/signup" className="text-green-600 hover:text-green-500 font-medium">
                                    Sign up
                                </Link>
                            </p>
                        </LazyLoading>
                    </form>
                </LazyLoading>
            </div>
        </div>
    );
};

export default Login;
