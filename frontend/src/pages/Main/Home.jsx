import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/UserContext";

const Home = () => {
    useUserAuth();
    const { user, clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        clearUser();
        navigate("/login");
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-2xl p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-800">Welcome to Event Booking</h1>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-150 ease-in-out"
                        >
                            Logout
                        </button>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">User Information</h2>
                        <div className="space-y-2">
                            <p><span className="font-medium">ID:</span> {user.id || user._id}</p>
                            <p><span className="font-medium">Email:</span> {user.email}</p>
                            {user.fullName && <p><span className="font-medium">Full Name:</span> {user.fullName}</p>}
                        </div>
                    </div>

                    <div className="text-center">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Event Management</h2>
                        <p className="text-gray-600">Your event booking dashboard will be here.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
