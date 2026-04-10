import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load session from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('internyx_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    // Mock login logic
    if (email && password) {
      const mockUser = {
        id: '123',
        name: email.split('@')[0],
        email: email,
        skills: [],
        education: '',
      };
      // Check if there was saved data from profile setup in mock db (localstorage)
      const existingDb = localStorage.getItem('internyx_db_' + email);
      const finalUser = existingDb ? JSON.parse(existingDb) : mockUser;
      
      setUser(finalUser);
      localStorage.setItem('internyx_user', JSON.stringify(finalUser));
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    // Mock signup logic
    if (name && email && password) {
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        skills: [],
        education: '',
        needsSetup: true
      };
      setUser(newUser);
      localStorage.setItem('internyx_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const updateProfile = (data) => {
    if (!user) return;
    const updatedUser = { ...user, ...data, needsSetup: false };
    setUser(updatedUser);
    localStorage.setItem('internyx_user', JSON.stringify(updatedUser));
    localStorage.setItem('internyx_db_' + user.email, JSON.stringify(updatedUser)); // Save to "DB"
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('internyx_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
