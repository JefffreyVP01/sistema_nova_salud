import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Al iniciar, intentamos recuperar el usuario del localStorage para no perder la sesión
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('usuario_sesion');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (userData) => {
        setUser(userData); 
        localStorage.setItem('usuario_sesion', JSON.stringify(userData)); // Lo hacemos persistente
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('usuario_sesion'); // Limpiamos al salir
    };

    return (
        <AuthContext.Provider value={{ 
            user, 
            login, 
            logout, 
            isAuthenticated: !!user 
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);