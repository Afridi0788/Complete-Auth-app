import type LoginData from "@/models/LoginData";
import type RegistrationData from "../models/RegisterData";
import apiClient from "@/Config/ApiClient";
import type LoginResponseData from "@/models/LoginResponseData";
import type User from "@/models/User";

// register user function
export const registerUser = async (signupData: RegistrationData) => {
  // api call to server to save the user data in database
  const response = await apiClient.post("/auth/register", signupData);

  return response.data;
};

// login user function

export const LoginUser = async (loginData: LoginData) => {
  const response = await apiClient.post<LoginResponseData>(
    "/auth/login",
    loginData,
    { withCredentials: true },
  );
  return response.data;
};

export const logoutUser = async () => {
  const response = apiClient.post(`/auth/logout`);
  return (await response).data;
};

// get current login user function

export const getCurrentUser = async (emailId: string | undefined) => {
  const response = await apiClient.get<User>(`/users/email/${emailId}`);
  return response.data;
};

//refresh token function
export const refreshToken = async () => {
  const response = await apiClient.post<LoginResponseData>(`/auth/refresh`);
  return response.data;
};

//apis
