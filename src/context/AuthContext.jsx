// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { authApi, tokenStorage } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load: if a token exists in localStorage, verify it with me.php
  useEffect(() => {
    const token = tokenStorage.get();

    if (!token) {
      // No token saved — user is not logged in, skip the network call
      setLoading(false);
      return;
    }

    authApi.me()
      .then((res) => {
        if (res.ok) {
          setUser(res.data);
        } else {
          // Token expired or invalid — clean it up
          tokenStorage.remove();
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (username, pwd) => {
    const res = await authApi.login(username, pwd);
    if (res.ok) setUser(res.data);
    return res;
  };

  const signup = async (username, pwd, email) => {
    return await authApi.signup(username, pwd, email);
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);