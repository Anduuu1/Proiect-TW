
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  login as apiLogin,
  register as apiRegister,
  fetchMe,
  setToken,
  setUnauthorizedHandler,
} from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);

    async function verificaSesiunea() {
      const token = localStorage.getItem("unihub_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const userData = await fetchMe();
        setUser(userData);
      } catch {
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    verificaSesiunea();

    return () => {
      setUnauthorizedHandler(() => {});
    };
  }, [logout]);

  const login = async (email, parola) => {
    const data = await apiLogin(email, parola);

    setToken(data.token);
    setUser(data.user);

    return data.user;
  };

  const register = async (nume, email, parola) => {
    const data = await apiRegister(nume, email, parola);

    setToken(data.token);
    setUser(data.user);

    return data.user;
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth trebuie folosit în interiorul AuthProvider");
  }

  return context;
}
