import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Asegúrate de que la ruta sea correcta

const ProtectedRoute = () => {
    const { isAuthenticated, loading } = useAuth();

    // Si todavía está cargando la sesión (por ejemplo, validando el token), puedes mostrar un spinner
    if (loading) {
        return <div>Cargando...</div>;
    }

    // Si NO está autenticado, lo mandamos al Login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Si está autenticado, permite ver las rutas hijas (Outlet)
    return <Outlet />;
};

export default ProtectedRoute;