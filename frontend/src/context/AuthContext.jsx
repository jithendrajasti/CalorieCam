import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// 1. Create the Context
const AuthContext = createContext();

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // In a real app, you'd save a JWT token here and in localStorage
  // const [token, setToken] = useState(null); 

  const navigate = useNavigate();
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
  // Mock login function
  const login = (email, password) => {
    // In a real app, you would POST this to your backend:
    // axios.post('/api/login', { email, password })
    //   .then(response => {
    //      setToken(response.data.token);
    //      setIsAuthenticated(true);
    //      toast.success("Login Successful!");
    //      navigate('/');
    //   })
    //   .catch(err => toast.error("Invalid credentials"));

    // For this example, we just simulate a successful login:
    if (email && password) {
      setIsAuthenticated(true);
      toast.success("Login Successful!");
      navigate('/');
    } else {
      toast.error("Please enter email and password");
    }
  };

  // Logout function
  const logout = () => {
    setIsAuthenticated(false);
    // setToken(null);
    // localStorage.removeItem('token');
    toast.info("You have been logged out.");
    navigate('/login');
  };

  // Pass the values to all children
  const value = {email,password,setEmail,setPassword,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Create a custom hook to easily consume the context
export const useAuth = () => {
  return useContext(AuthContext);
};