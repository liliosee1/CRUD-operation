import axios from "axios";

const TOKEN_KEY = "token";
const USER_KEY = "user";
const REFRESH_TOKEN_KEY = "refreshToken";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://sms-express-app-1-production-a843.up.railway.app/api";

export const registerUser = async ({ email, password }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, { email, password });
    return response?.data?.data ?? response?.data ?? {};
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Registration failed.";

    throw new Error(message);
  }
};

export const verifyEmail = async ({ email, otp }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/verify-email`, { email, otp });
    return response?.data?.data ?? response?.data ?? {};
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Verification failed.";

    throw new Error(message);
  }
};

export const resendVerificationOtp = async ({ email }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/resend-verification`, { email });
    return response?.data?.data ?? response?.data ?? {};
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Could not resend verification code.";

    throw new Error(message);
  }
};

export const loginUser = async ({ email, password }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
    const payload = response?.data?.data ?? response?.data ?? {};

    const token =
      payload.accessToken ||
      payload.token ||
      payload.access_token ||
      payload.tokens?.accessToken ||
      payload.tokens?.token ||
      null;

    const refreshToken =
      payload.refreshToken ||
      payload.refresh_token ||
      payload.tokens?.refreshToken ||
      payload.tokens?.refresh_token ||
      null;

    const user = payload.user || payload.profile || payload.data?.user || null;

    if (!token) {
      throw new Error("No authentication token was returned by the server.");
    }

    localStorage.setItem(TOKEN_KEY, token);

    if (refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    } else {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }

    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }

    return { accessToken: token, token, refreshToken, user: user || { email } };
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Invalid email or password.";

    throw new Error(message);
  }
};

export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const getStoredUser = () => {
  const rawUser = localStorage.getItem(USER_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch {
    return null;
  }
};

export const isAuthenticated = () => Boolean(getStoredToken());
