import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/api';

const DetalleVenta = () => {
    const { id_venta } = useParams();
    const navigate = useNavigate();
    const [detalles, setDetalles] = useState([]);

    useEffect(() => {
        const obtenerDetalles = async () => {
            try {
                const data = await api.get(`detalle_ventas/${id_venta}`);
                setDetalles(data);
            } catch (error) {
                console.error("Error:", error);
            }
        };
        obtenerDetalles();
    }, [id_venta]);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 className="page-title">Detalles de la Venta Nro. #{id_venta}</h2>
                <button className="btn-cancel" onClick={() => navigate('/ventas')}>
                    Volver a Ventas
                </button>
            </div>

            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID Detalle</th>
                        <th>ID Venta</th>
                        <th>ID Producto</th>
                        <th>Cantidad</th>
                        <th>Precio Unitario</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {detalles.map((d) => (
                        <tr key={d.id_detalle}>
                            <td>{d.id_detalle}</td>
                            <td>{d.id_venta}</td>
                            <td>{d.id_producto}</td>
                            <td>{d.cantidad}</td>
                            <td>S/ {parseFloat(d.precio_unitario).toFixed(2)}</td>
                            <td style={{ fontWeight: 'bold', color: '#28a745' }}>
                                S/ {parseFloat(d.subtotal).toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DetalleVenta;