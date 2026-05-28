import React, { createContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext();

export function AuthProvider({ children }){
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(()=>{
    if(token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  },[token]);

  const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const api = axios.create({ baseURL });
  api.interceptors.request.use(cfg => {
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
    return cfg;
  });

  return (
    <AuthContext.Provider value={{ token, setToken, api }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext;
