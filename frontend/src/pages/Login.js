import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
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

        // Simulación de validación (Luego lo conectamos a api.js)
        if (credenciales.correo === "admin@admin.com" && credenciales.clave === "1234") {
            setError(false);

            // Pasamos un objeto con los datos que quieras recordar
            login({
                id_usuario: 1,
                nombre: 'Administrador',
                id_rol: 1,
                correo: credenciales.correo
            });

            alert("Bienvenido al sistema");
            navigate('/ventas');
        } else {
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