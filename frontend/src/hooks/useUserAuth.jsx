import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { graphqlRequest } from "../utils/axiosInstance";
import { UserContext } from "../context/UserContext";
import { GET_USER_INFO_QUERY } from "../services/authQuery";

export const useUserAuth = () => {
    const { user, updateUser, clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            clearUser();
            navigate("/login");
            return;
        }

        if (user) return;

        let isMounted = true;

        const fetchUserInfo = async () => {
            try {
                const response = await graphqlRequest(GET_USER_INFO_QUERY);

                if (isMounted && response?.data?.getUserInfo) {
                    updateUser(response.data.getUserInfo);
                }
            } catch (error) {
                console.error("Failed to fetch user info:", error);
                if (isMounted) {
                    localStorage.removeItem("token");
                    clearUser();
                    navigate("/login");
                }
            }
        };

        fetchUserInfo();

        return () => {
            isMounted = false;
        };
    }, [user, updateUser, clearUser, navigate]);
};
