import { create } from "zustand";
import api from "../lib/axios";
import { toast } from "react-hot-toast";

export const useNoteStore = create((set, get) => ({
    notes: [],
    loading: false,
    isRateLimited: false,

    fetchNotes: async () => {
        set({ loading: true });
        try {
            const res = await api.get("/notes");
            set({ notes: res.data, isRateLimited: false });
        } catch (error) {
            console.log("Error fetching notes", error);
            if (error.response?.status === 429) {
                set({ isRateLimited: true });
            } else {
                toast.error("Failed to load notes");
            }
        } finally {
            set({ loading: false });
        }
    },

    createNote: async (data, navigate) => {
        set({ loading: true });
        try {
            const res = await api.post("/notes", data);
            set((state) => ({ notes: [res.data, ...state.notes] }));
            toast.success("Note created successfully!");
            // No longer navigating here, we'll navigate in the component or keep it here but the API is fast enough
            // actually, let's keep it here for simplicity but the state is updated
            navigate("/");
        } catch (error) {
            console.log("Error creating note", error);
            if (error.response?.status === 429) {
                toast.error("Slow down! You are creating notes too fast", { icon: "💀" });
            } else {
                toast.error("Failed to create note");
            }
        } finally {
            set({ loading: false });
        }
    },

    updateNote: async (id, data, navigate) => {
        // Optimistic update
        const previousNotes = get().notes;
        set((state) => ({
            notes: state.notes.map((note) => (note._id === id ? { ...note, ...data } : note)),
        }));

        if (navigate) navigate("/"); // Navigate immediately for better feel

        try {
            const res = await api.put(`/notes/${id}`, data);
            // Sync with server response just in case
            set((state) => ({
                notes: state.notes.map((note) => (note._id === id ? res.data : note)),
            }));
            toast.success("Note updated successfully!");
        } catch (error) {
            console.log("Error updating note", error);
            set({ notes: previousNotes }); // Rollback
            toast.error("Failed to update note");
        }
    },

    deleteNote: async (id, navigate) => {
        // Optimistic update
        const previousNotes = get().notes;
        set((state) => ({
            notes: state.notes.filter((note) => note._id !== id),
        }));

        if (navigate) navigate("/"); // Navigate immediately if we are on the detail page

        try {
            await api.delete(`/notes/${id}`);
            toast.success("Note deleted successfully!");
        } catch (error) {
            console.log("Error deleting note", error);
            set({ notes: previousNotes }); // Rollback
            toast.error("Failed to delete note");
        }
    },
}));
