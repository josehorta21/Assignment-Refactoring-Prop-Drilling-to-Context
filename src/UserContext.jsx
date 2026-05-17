import { createContext, useState } from 'react';

// Initialize the Context
export const UserContext = createContext(null);

// Custom Provider component that holds user state
export function UserProvider({ children }) {
  // Centralized user state — name, email, and themePreference
  const [user, setUser] = useState({
    name: 'Jose Horta',
    email: 'jose.horta@example.com',
    themePreference: 'light',
    role: 'Computer Science Student',
    joinedDate: '2024-09-01',
  });

  // Helper to update the user (e.g., for theme switching demo)
  const updateUser = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const toggleTheme = () => {
    setUser((prev) => ({
      ...prev,
      themePreference: prev.themePreference === 'light' ? 'dark' : 'light',
    }));
  };

  // Value exposed to consumers — no prop drilling needed
  const value = {
    user,
    updateUser,
    toggleTheme,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
