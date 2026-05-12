import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [credenciales, setCredenciales] = useState({ correo: '', clave: '' });
    const [error, setError] = useState(false);
    const navigate = useNavigate();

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
            alert("Bienvenido al sistema");
            navigate('/ventas'); // Te manda al Dashboard
        } else {
            setError(true);
        }
    };

    return (
        <div>
            <h1>Iniciar Sesión</h1>
            <form onSubmit={manejarLogin}>
                {error && (
                    <p>Correo o contraseña incorrectos</p>
                )}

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

                <br />

                <button type="submit">Iniciar Sesión</button>
            </form>
        </div>
    );
};

export default Login;