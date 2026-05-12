import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/api';

const DetalleVenta = () => {
    const { id_venta } = useParams();
    const navigate = useNavigate();
    
    const [detalles, setDetalles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerDetalles = async () => {
            
            const idParseado = parseInt(id_venta, 10);
            
            if (isNaN(idParseado) || idParseado <= 0) {
                setError("El ID de la venta proporcionado en la URL no es válido.");
                setLoading(false);
                return;
            }

            try {
                const data = await api.get(`detalle_ventas?id_venta=${idParseado}`);
                setDetalles(data);
                setError(null);
            } catch (err) {
                console.error("Error al obtener detalles:", err);
                setError("Ocurrió un error de conexión al intentar cargar los detalles de esta venta.");
            } finally {
                setLoading(false);
            }
        };
        
        if (id_venta) {
            obtenerDetalles();
        }
    }, [id_venta]);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 className="page-title">Detalles de la Venta Nro. #{id_venta}</h2>
                <button className="btn-cancel" onClick={() => navigate('/ventas')}>
                    Volver a Ventas
                </button>
            </div>

            {loading && <p style={{ textAlign: 'center', marginTop: '20px' }}>Cargando detalles...</p>}
            
            {error && <p style={{ textAlign: 'center', marginTop: '20px', color: 'red', fontWeight: 'bold' }}>{error}</p>}

            {!loading && !error && (
                <table className="main-table">
                    <thead>
                        <tr>
                            <th>ID Detalle</th>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio Unitario</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        {detalles.map((d) => (
                            <tr key={d.id_detalle}>
                                <td>{d.id_detalle}</td>
                                <td>{d.producto || d.id_producto}</td>
                                <td>{d.cantidad}</td>
                                <td>S/ {parseFloat(d.precio_unitario).toFixed(2)}</td>
                                <td style={{ fontWeight: 'bold', color: '#28a745' }}>
                                    S/ {parseFloat(d.subtotal).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            
            {!loading && !error && detalles.length === 0 && (
                <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
                    No se encontraron detalles asociados a esta venta en la base de datos.
                </p>
            )}
        </div>
    );
};

export default DetalleVenta;