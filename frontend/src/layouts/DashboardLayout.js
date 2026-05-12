import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    const { isAuthenticated } = useAuth();

    // Si el usuario no está logueado, lo mandamos al login (Seguridad)
    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    return (
        <div style={{ display: 'flex' }}>
            {/* El Menú Lateral fijo */}
            <Sidebar />

            {/* El contenido de la derecha que cambiará según la ruta */}
            <main style={{ flex: 1, padding: '20px' }}>
                <Outlet /> 
            </main>
        </div>
    );
};

export default DashboardLayout;