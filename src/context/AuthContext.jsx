import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return api.onAuthChange(async (nextUser) => {
      setLoading(true);
      const admin = nextUser ? await api.checkAdmin(nextUser.uid) : false;
      setUser(nextUser);
      setIsAdmin(admin);
      setLoading(false);
    });
  }, []);

  const value = {
    user,
    isAdmin,
    loading,
    register: api.register,
    login: api.login,
    adminLogin: api.adminLogin,
    logout: api.logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
