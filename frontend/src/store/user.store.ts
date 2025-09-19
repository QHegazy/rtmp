import { create } from "zustand";
import { User } from "@/types/user";

interface UserStore {
  setUser: (user: User) => void;
  clearUser: () => void;
  getUser: () => User | null;
}

export const useUserStore = create<UserStore>(() => {
  let _user: User | null = null; 

  return {
    setUser: (user: User) => {
      _user = user;
    },
    clearUser: () => {
      _user = null;
    },
    getUser: () => _user,
  };
});

