import API from "./axios";

// Register User
export const registerUser = (data) => {
  return API.post("accounts/register/", data);
};

// Login User
export const loginUser = (data) => {
  return API.post("token/", data);
};

// Get Logged-in User Profile
export const getProfile = () => {
  const token = localStorage.getItem("access");

  return API.get("accounts/profile/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
};

// Check Login
export const isAuthenticated = () => {
  return !!localStorage.getItem("access");
};