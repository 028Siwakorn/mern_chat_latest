import { create } from "zustand";
import api from "../services/api";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  users: [],
  messages: [],
  selectedUser: null,
  isUserLoading: false,
  isMessageLoading: false,
  isTyping: false,
  getUsers: async () => {
    set({ isUserLoading: true });
    try {
      const response = await api.get("/message/users");
      set({ users: response.data });
    } catch (error) {
      toast.error(error.response.data.message || "Get users failed");
    } finally {
      set({ isUserLoading: false });
    }
  },
  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const response = await api.post(
        "/message/send/" + selectedUser._id,
        messageData,
      );
      set({ messages: [...messages, response.data] });
    } catch (error) {
      toast.error(error.response.data.message || "Sending message failed");
    }
  },
  deleteMessage: async (messageId) => {
    try {
      await api.delete(`/message/delete/${messageId}`);
      set({
        messages: get().messages.filter((msg) => msg._id !== messageId),
      });
      toast.success("Message deleted");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Deleting message failed",
      );
    }
  },
  getMessage: async (userId) => {
    set({ isMessageLoading: true });
    try {
      const response = await api.get(`/message/${userId}`);
      set({ messages: response.data });
    } catch (error) {
      toast.error(error.response.data.message || "Getting message failed");
    } finally {
      set({ isMessageLoading: false });
    }
  },
  setSelectedUser: (selectedUser) => set({ selectedUser, isTyping: false }),
  subscribeToMessages: () => {
    const { selectedUser } = get();
    if (!selectedUser) return;
    const socket = useAuthStore.getState().socket;

    socket.on("newMessage", (newMessage) => {
      const isMessageSentFromSelectedUser =
        newMessage.senderId === selectedUser._id;
      if (!isMessageSentFromSelectedUser) return;

      set({ messages: [...get().messages, newMessage] });
    });

    // Listen for message deletions in realtime
    socket.on("messageDeleted", ({ messageId }) => {
      set({
        messages: get().messages.filter((msg) => msg._id !== messageId),
      });
    });

    // Listen for typing indicators
    socket.on("userTyping", ({ senderId }) => {
      if (senderId === get().selectedUser?._id) {
        set({ isTyping: true });
      }
    });

    socket.on("userStopTyping", ({ senderId }) => {
      if (senderId === get().selectedUser?._id) {
        set({ isTyping: false });
      }
    });
  },
  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) {
      return;
    }
    socket.off("newMessage");
    socket.off("messageDeleted");
    socket.off("userTyping");
    socket.off("userStopTyping");
    set({ isTyping: false });
  },
}));
