import axios from "axios";

const api = axios.create();

api.interceptors.response.use(
  response => response,
  error => {
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      // Remove token and force logout
      localStorage.removeItem("token");
      window.dispatchEvent(new Event("storage"));
      // Optionally redirect to login
      window.location.href = "/#/login"; // For HashRouter
    }
    return Promise.reject(error);
  }
);

export default api;