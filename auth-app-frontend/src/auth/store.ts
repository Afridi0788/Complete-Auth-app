import type LoginData from "@/models/LoginData";
import type LoginResponseData from "@/models/LoginResponseData";
import type User from "@/models/User";
import { LoginUser, logoutUser } from "@/Services/AuthService";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const LOCAL_KEY = "app_state";

// global auth state
type AuthState = {
  accessToken: string | null;
  user: User | null;
  authStatus: boolean;
  authLoading: boolean;

  login: (loginData: LoginData) => Promise<LoginResponseData>;
  logout: (silent?: boolean) => void;

  checkLogin: () => boolean | undefined;

  changeLocalLoginData: (
    accessToken: string,
    user: User,
    authStatus: boolean,
    
  ) => void;
};

// main logic for global state

const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      user: null,
      authStatus: false,
      authLoading: false,


      changeLocalLoginData: (accessToken,user, authStatus) => {
        set({
          accessToken,
          user,
          authStatus,
          
        });
       },
      login: async (loginData) => {
        console.log("started login ...");
        set({ authLoading: true });
        try {
          const loginResponseData = await LoginUser(loginData);
          console.log(loginResponseData);

          set({
            accessToken: loginResponseData.accessToken,
            user: loginResponseData.user,
            authStatus: true,
          });
          return loginResponseData;
        } catch (error) {
          // return Promise.reject(error);
          console.log(error);
          throw error;
        } finally {
          set({
            authLoading: false,
          });
        }
      },
      logout: async (silent = false) => {
        try {
          // if (!silent) {
          //     await logoutUser();
          // }
          set({
            authLoading: true,
          });
          await logoutUser();
        } catch (error) {
        } finally {
          set({
            authLoading: false,
          });
        }

        // logout krte hi cookies wagera expire ho jayegi
        //  await logoutUser();  isko bina silent pr codition lgaye dono frontend and backend se logout ho jayega
        set({
          accessToken: null,
          user: null,
          authLoading: false,
          authStatus: false,
        });
      },
      checkLogin: () => {
        if (get().accessToken && get().authStatus) {
          return true;
        } else {
          return false;
        }
      },
       
    }),
    {
      name: LOCAL_KEY,
    },
  ),
);

export default useAuth;
