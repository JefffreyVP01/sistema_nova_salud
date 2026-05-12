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
        <div className="dashboard-container">
            {/* El Menú Lateral fijo */}
            <Sidebar />

            {/* El contenido de la derecha que cambiará según la ruta */}
            <main className="main-content">
                <Outlet /> 
            </main>
        </div>
    );
};

export default DashboardLayout;