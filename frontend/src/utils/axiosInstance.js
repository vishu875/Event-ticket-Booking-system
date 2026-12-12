import axios from "axios";
import { GRAPHQL_API } from "./apiPaths";

const axiosInstance = axios.create({
  baseURL: GRAPHQL_API,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("token");
    if (accessToken && accessToken.trim() !== "") {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (
        error.response.status === 401 &&
        window.location.pathname !== "/login"
      ) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      } else if (error.response.status === 500) {
        console.error(
          "Server error:",
          error.response.data || "Please try again later."
        );
      }
    } else if (error.code === "ECONNABORTED") {
      console.error(
        "Request timed out, please check your internet connection."
      );
    } else if (error.request) {
      console.error("No response from server. Please check your connection.");
    }
    return Promise.reject(error);
  }
);

/**
 * Function to execute a GraphQL query or mutation
 * @param {string} query - GraphQL query/mutation string
 * @param {object} variables - GraphQL variables (optional)
 * @returns {Promise<any>} - Data returned from the GraphQL server
 */
export const graphqlRequest = async (query, variables = {}) => {
  try {
    const response = await axiosInstance.post("", {
      query,
      variables,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default axiosInstance;
