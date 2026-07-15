import useAuth from "@/auth/store";
import { refreshToken } from "@/Services/AuthService";
import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8083/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const accessToken = useAuth.getState().accessToken;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

let isRefreshing = false;
let pending: any[] = [];

function queueRequest(cb: any) {
  pending.push(cb);
}

function resolveQueue(newToken: string | null) {
  pending.forEach((cb) => cb(newToken));
  pending = [];
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // FIX 1: Safely check error.response using optional chaining (?.)
    const is401 = error.response?.status === 401;
    const original = error.config;

    if (!is401 || original._retry) {
      return Promise.reject(error);
    }
    original._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        queueRequest((newToken: string | null) => {
          // FIX 2: Correctly handle the rejection if token is invalid or literally the string "null"
          if (!newToken || newToken === "null") {
            return reject(error);
          }
          original.headers.Authorization = `Bearer ${newToken}`;
          resolve(apiClient(original));
        });
      });
    }

    isRefreshing = true;

    try {
      // FIX 3 (Warning): Ensure `refreshToken()` uses a standard `axios.post()`
      // and NOT `apiClient.post()`, otherwise it will trigger an infinite interceptor loop.
      const loginResponse = await refreshToken();
      const newToken = loginResponse.accessToken;

      if (!newToken) throw new Error("no access token received");

      useAuth
        .getState()
        .changeLocalLoginData(
          loginResponse.accessToken,
          loginResponse.user,
          true,
        );

      resolveQueue(newToken);
      original.headers.Authorization = `Bearer ${newToken}`;
      return apiClient(original);
    } catch (refreshError) {
      // Pass the string "null" to cleanly reject the queued promises
      resolveQueue("null");
      useAuth.getState().logout();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default apiClient;
