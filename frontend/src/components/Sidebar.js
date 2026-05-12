import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <nav>
            <h3>Nova Salud</h3>
            <ul>
                <li>
                    <Link to="/ventas">Ventas</Link>
                </li>
                <li>
                    <Link to="/inventario">Inventario</Link>
                </li>

                <hr />
                <p><strong>Mantenimiento</strong></p>

                <li>
                    <Link to="/roles">Roles</Link>
                </li>
                <li>
                    <Link to="/tipo-documento">Tipos de Documento</Link>
                </li>
                <li>
                    <Link to="/metodo-pago">Métodos de Pago</Link>
                </li>
                <li>
                    <Link to="/categorias">Categorías</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Sidebar;