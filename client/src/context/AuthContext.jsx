import { createContext, useContext, useState, useEffect } from "react";
import { getMe, loginUser, registerUser, logoutUser, updateProfile, deleteAccountAPI } from "../utils/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await getMe();
        setUser(data.user);
      } catch {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await loginUser({ email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data;
  };

  const register = async (name, email, password, phone) => {
    const { data } = await registerUser({ name, email, password, phone });
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // ignore
    }
    localStorage.removeItem("token");
    setUser(null);
  };

  /**
   * Call PUT /api/auth/profile, then sync the returned user into global state.
   * Any component reading `user` from useAuth() will re-render automatically.
   * @param {object} payload - { name?, phone?, address?, currentPassword?, newPassword? }
   * @returns {object} updated user object
   */
  const updateUser = async (payload) => {
    const { data } = await updateProfile(payload);
    setUser(data.user);
    return data.user;
  };

  /**
   * Calls DELETE /api/auth/delete, removes token, and sets user state to null.
   */
  const deleteAccount = async () => {
    const { data } = await deleteAccountAPI();
    localStorage.removeItem("token");
    setUser(null);
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setUser, updateUser, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

