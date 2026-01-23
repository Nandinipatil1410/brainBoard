import { create } from "zustand";
import api from "../lib/axios";
import { toast } from "react-hot-toast";

export const useAuthStore = create((set, get) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,

    checkAuth: async () => {
        try {
            const res = await api.get("/auth/me");
            set({ authUser: res.data });
        } catch (error) {
            console.log("Error in checkAuth:", error);
            set({ authUser: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true });
        try {
            const res = await api.post("/auth/signup", data);
            set({ authUser: res.data });
            localStorage.setItem("token", res.data.token);
            toast.success("Account created successfully");
        } catch (error) {
            toast.error(error.response.data.message || "Failed to sign up");
        } finally {
            set({ isSigningUp: false });
        }
    },

    login: async (data) => {
        set({ isLoggingIn: true });
        try {
            const res = await api.post("/auth/login", data);
            set({ authUser: res.data });
            localStorage.setItem("token", res.data.token);
            toast.success("Logged in successfully");
        } catch (error) {
            toast.error(error.response.data.message || "Failed to log in");
        } finally {
            set({ isLoggingIn: false });
        }
    },

    logout: async () => {
        try {
            localStorage.removeItem("token");
            set({ authUser: null });
            toast.success("Logged out successfully");
        } catch (error) {
            toast.error("Failed to log out");
        }
    },
}));
