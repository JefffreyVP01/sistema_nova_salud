import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useAuth(); // Extraemos el usuario del contexto
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isAdmin = user?.id_rol === 1;

    return (
        <nav className="sidebar-container">
            <div>
                <h1 className="sidebar-title">Nova Salud</h1>
                <p className="user-info">
                    Sesión: {user?.nombres} {user?.apellidos}
                </p>
                <ul className="sidebar-list">
                    <hr />
                    <p className="section-label">Operaciones</p>
                    <li>
                        <Link to="/ventas">Ventas</Link>
                    </li>
                    <li>
                        <Link to="/clientes">Clientes</Link>
                    </li>
                    <li>
                        <Link to="/inventario">Inventario</Link>
                    </li>

                    {isAdmin && (
                        <>
                            <hr />
                            <p className="section-label">Mantenimiento</p>
                            <li>
                                <Link to="/usuarios">Usuarios</Link>
                            </li>
                            <li>
                                <Link to="/roles">Roles</Link>
                            </li>
                            <li>
                                <Link to="/tipo_documento">Tipos de Documento</Link>
                            </li>
                            <li>
                                <Link to="/metodo_pago">Métodos de Pago</Link>
                            </li>
                            <li>
                                <Link to="/categorias">Categorías</Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
            <button onClick={handleLogout} className="btn-exit">
                Cerrar Sesión
            </button>
        </nav>
    );
};

export default Sidebar;