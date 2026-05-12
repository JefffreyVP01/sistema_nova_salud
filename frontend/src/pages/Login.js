import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/api';
import './Login.css'

const Login = () => {
    const [credenciales, setCredenciales] = useState({ correo: '', clave: '' });
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setCredenciales({
            ...credenciales,
            [e.target.name]: e.target.value
        });
    };

    const manejarLogin = async (e) => {
        e.preventDefault();
        try {
            // 1. Llamada real al backend usando tu api.js
            // Ajusta 'usuarios/login' según como lo tenga tu compañero
            const res = await api.post('usuarios/login', credenciales);

            if (res && res.id_usuario) {
                setError(false);

                // 2. Guardamos todos los datos que devuelve la DB en el contexto
                login({
                    id_usuario: res.id_usuario,
                    nombre: res.nombres,        // Nombre obtenido de la DB
                    apellido: res.apellidos,    // Asegúrate de traer el apellido también
                    id_rol: res.id_rol,
                    correo: res.correo
                });

                // 3. Mensaje personalizado con el nombre de la DB
                alert(`Bienvenido al sistema, ${res.nombres}`);
                navigate('/ventas');
            } else {
                setError(true);
            }
        } catch (err) {
            console.error("Error en el login:", err);
            setError(true);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Nova Salud</h1>
                <form onSubmit={manejarLogin}>
                    {error && (
                        <p className='error-message'>Correo o contraseña incorrectos</p>
                    )}
                    <div className='login-input-group'>
                        <div>
                            <label htmlFor="correo">Correo Electrónico:</label>
                            <br />
                            <input
                                type="email"
                                id="correo"
                                name="correo"
                                required
                                onChange={handleChange}
                            />
                        </div>

                        <br />

                        <div>
                            <label htmlFor="clave">Contraseña:</label>
                            <br />
                            <input
                                type="password"
                                id="clave"
                                name="clave"
                                required
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <br />

                    <button className="btn-login" type="submit">Iniciar Sesión</button>
                </form>
            </div>
        </div>
    );
};

export default Login;