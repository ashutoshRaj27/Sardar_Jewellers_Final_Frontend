// src/admin/context/AdminContext.tsx
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

interface AdminUser {
  userName: string;
  userRole: number;
}

interface AdminContextType {
  user: AdminUser | null;
  setUser: (user: AdminUser | null) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize user state by attempting to read from localStorage
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const storedUserName = localStorage.getItem('userName');
      const storedUserRole = localStorage.getItem('userRole'); // Assuming userRole is stored as a string

      if (storedUserName && storedUserRole) {
        // Return the parsed user object if both are found
        return {
          userName: storedUserName,
          userRole: parseInt(storedUserRole, 10), // Convert role back to number
        };
      }
    } catch (error) {
      // Handle potential errors if localStorage is not accessible (e.g., security errors)
      console.error("Failed to read user from localStorage:", error);
    }
    return null; // Default to null if nothing is found or an error occurs
  });

  // Optional: Use useEffect to sync user state with localStorage whenever it changes
  // This is good practice to ensure localStorage is always up-to-date with context
  useEffect(() => {
    if (user) {
      localStorage.setItem('userName', user.userName);
      localStorage.setItem('userRole', user.userRole.toString());
    } else {
      // Clear localStorage if user logs out or context is set to null
      localStorage.removeItem('userName');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userToken'); // Also clear the token if you have one
    }
  }, [user]); // Re-run this effect whenever the 'user' object in context changes


  return (
    <AdminContext.Provider value={{ user, setUser }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};