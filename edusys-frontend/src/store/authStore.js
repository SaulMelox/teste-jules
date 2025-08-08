import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// In a real app, the token would be decoded to get the user role
const mockUserRoles = {
  'admin-token': 'Admin',
  'director-token': 'Director',
  'professor-token': 'Professor',
};

const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      login: (token) => {
        const role = mockUserRoles[token];
        if (role) {
          set({ token, user: { role } });
        }
      },
      logout: () => set({ token: null, user: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

export default useAuthStore;
