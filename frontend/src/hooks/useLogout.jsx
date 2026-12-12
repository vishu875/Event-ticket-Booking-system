import { useCallback, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export const useLogout = () => {
    const navigate = useNavigate();
    const { updateState } = useContext(UserContext);

    const handleLogout = useCallback(() => {
        if (updateState) {
            updateState({ token: null });
        }

        localStorage.removeItem("token");
        localStorage.removeItem("userId");

        navigate("/login");
    }, [updateState, navigate]);

    return { handleLogout };
};
