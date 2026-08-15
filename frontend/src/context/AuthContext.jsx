import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('token'));
  const [adminName, setAdminName] = useState(() => sessionStorage.getItem('adminName'));
  const [adminRole, setAdminRole] = useState(() => sessionStorage.getItem('adminRole'));

  const loginUser = (loginResponse) => {
    const resp = loginResponse && loginResponse.data ? loginResponse.data : loginResponse;
    const tokenVal = resp?.token;
    if (!tokenVal) {
      throw new Error('Login failed: missing token in response');
    }
    const name = resp?.name || 'Admin';
    const role = resp?.role || 'ADMIN';

    sessionStorage.setItem('token', tokenVal);
    sessionStorage.setItem('adminName', name);
    sessionStorage.setItem('adminRole', role);
    setToken(tokenVal);
    setAdminName(name);
    setAdminRole(role);
  };

  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('adminName');
    sessionStorage.removeItem('adminRole');
    setToken(null);
    setAdminName(null);
    setAdminRole(null);
  };

  const value = useMemo(
    () => ({
      token,
      adminName,
      adminRole,
      isAuthenticated: Boolean(token),
      loginUser,
      logout,
    }),
    [token, adminName, adminRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
