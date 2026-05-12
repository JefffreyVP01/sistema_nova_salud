import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/api';

const Ventas = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // --- IMPORTANTE: Aquí conectas tu AuthProvider ---
    // Si usas un hook como useAuth, extrae el ID del usuario logueado.
    // Por ahora, pondremos un 1 estático como ejemplo firme.
    const idUsuarioLogueado = 1;

    const [ventas, setVentas] = useState([]);
    const [productos, setProductos] = useState([]);
    const [metodosPago, setMetodosPago] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [usuarios, setUsuarios] = useState([]);

    // Estado para el carrito (lista de detalle_ventas temporales)
    const [cart, setCart] = useState([]);

    // Estado del formulario maestro (Venta)
    const [formVenta, setFormVenta] = useState({
        id_usuario: idUsuarioLogueado,
        id_cliente: location.state?.id_cliente || '', // Captura desde Clientes.js
        id_metodo_pago: ''
    });

    // Estado del formulario detalle (Carrito)
    const [formDetalle, setFormDetalle] = useState({
        id_producto: '',
        nombre_producto: '', // Solo visual
        precio_unitario: '',
        cantidad: '',
        subtotal: 0
    });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [resVentas, resProd, resMetodos, resCli, resUsu] = await Promise.all([
                api.get('ventas'),
                api.get('productos'),
                api.get('metodos_pago'), // Asegura que este endpoint exista
                api.get('clientes'),
                api.get('usuarios')
            ]);
            setVentas(resVentas);
            setProductos(resProd);
            setMetodosPago(resMetodos);
            setClientes(resCli);
            setUsuarios(resUsu);
        } catch (error) {
            console.error("Error cargando datos de ventas:", error);
        }
    };

    // --- LÓGICA DEL CARRITO ---

    const handleProductoChange = (e) => {
        const idProd = e.target.value;
        if (!idProd) {
            setFormDetalle({ id_producto: '', nombre_producto: '', precio_unitario: '', cantidad: '', subtotal: 0 });
            return;
        }

        const productoElegido = productos.find(p => p.id_producto.toString() === idProd);
        if (productoElegido) {
            setFormDetalle({
                ...formDetalle,
                id_producto: productoElegido.id_producto,
                nombre_producto: productoElegido.nombre,
                precio_unitario: productoElegido.precio_venta,
                cantidad: '',
                subtotal: 0
            });
        }
    };

    const handleCantidadChange = (e) => {
        let cant = parseInt(e.target.value) || 0;
        const productoElegido = productos.find(p => p.id_producto === formDetalle.id_producto);

        if (productoElegido) {
            // Límite estricto por stock_actual
            if (cant > productoElegido.stock_actual) {
                cant = productoElegido.stock_actual;
            }
        }

        setFormDetalle({
            ...formDetalle,
            cantidad: cant,
            subtotal: parseFloat((cant * formDetalle.precio_unitario).toFixed(2))
        });
    };

    const handlePrecioChange = (e) => {
        const nuevoPrecio = parseFloat(e.target.value) || 0;
        setFormDetalle({
            ...formDetalle,
            precio_unitario: nuevoPrecio,
            subtotal: parseFloat((formDetalle.cantidad * nuevoPrecio).toFixed(2))
        });
    };

    const agregarAlCarrito = () => {
        if (!formDetalle.id_producto || formDetalle.cantidad <= 0) {
            alert("Seleccione un producto y una cantidad válida.");
            return;
        }

        const nuevoItem = {
            id_producto: formDetalle.id_producto,
            nombre_producto: formDetalle.nombre_producto,
            cantidad: formDetalle.cantidad,
            precio_unitario: parseFloat(formDetalle.precio_unitario),
            subtotal: formDetalle.subtotal
        };

        setCart([...cart, nuevoItem]);

        // Limpiar formulario de detalle
        setFormDetalle({ id_producto: '', nombre_producto: '', precio_unitario: '', cantidad: '', subtotal: 0 });
    };

    const quitarDelCarrito = (index) => {
        const nuevoCarrito = [...cart];
        nuevoCarrito.splice(index, 1);
        setCart(nuevoCarrito);
    };

    // Calcular el Total dinámicamente sumando los subtotales del carrito
    const totalCalculado = cart.reduce((acc, item) => acc + item.subtotal, 0).toFixed(2);

    // Próximo ID visual (Autogenerado)
    const proximoId = ventas.length > 0 ? Math.max(...ventas.map(v => v.id_venta)) + 1 : 1;

    // --- LÓGICA DE REGISTRO ---

    const handleGenerarVenta = async () => {
        if (cart.length === 0) return alert("El carrito está vacío.");
        if (!formVenta.id_cliente) return alert("Debe seleccionar un cliente.");
        if (!formVenta.id_metodo_pago) return alert("Debe seleccionar un método de pago.");

        try {
            // 1. Se registra la venta maestra
            const dataVenta = {
                total: totalCalculado,
                id_metodo_pago: formVenta.id_metodo_pago,
                id_cliente: formVenta.id_cliente,
                id_usuario: formVenta.id_usuario
            };

            const respuestaVenta = await api.post('ventas', dataVenta);

            // Asumimos que tu backend devuelve el ID generado como insertId o id_venta
            const idGenerado = respuestaVenta.insertId || respuestaVenta.id_venta;

            if (!idGenerado) throw new Error("El backend no devolvió el ID de la venta generada.");

            // 2. Se registran los detalles iterando el carrito
            for (let item of cart) {
                await api.post('detalle_ventas', {
                    id_venta: idGenerado,
                    id_producto: item.id_producto,
                    cantidad: item.cantidad,
                    precio_unitario: item.precio_unitario,
                    subtotal: item.subtotal
                });
            }

            // 3. Limpiar y recargar
            alert("Venta registrada con éxito.");
            setCart([]);
            setFormVenta({ ...formVenta, id_metodo_pago: '' });
            cargarDatos(); // Recarga ventas e inventario
        } catch (error) {
            console.error("Error al procesar la transacción:", error);
            alert("Hubo un error al generar la venta.");
        }
    };

    return (
        <div>
            <h2 className="page-title">Gestor de Ventas</h2>

            <div className="sales-container">
                {/* PANEL IZQUIERDO: DATOS DE LA VENTA */}
                <div className="card-panel" style={{ flex: 1 }}>
                    <h3>Datos de Venta</h3>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>ID de Venta (Próximo):</label>
                        <input type="text" value={`#${proximoId}`} readOnly style={{ backgroundColor: '#e9ecef' }} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>ID de Usuario:</label>
                        <input type="text" value={formVenta.id_usuario} readOnly style={{ backgroundColor: '#e9ecef' }} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>Cliente:</label>
                        <input
                            type="text"
                            value={formVenta.id_cliente}
                            readOnly
                            placeholder="Seleccione en Clientes."
                            style={{ backgroundColor: '#e9ecef' }}
                        />
                    </div>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>Método de pago:</label>
                        <select
                            value={formVenta.id_metodo_pago}
                            onChange={(e) => setFormVenta({ ...formVenta, id_metodo_pago: e.target.value })}
                            required
                        >
                            <option value="">Seleccione un método de pago</option>
                            {metodosPago.map(m => (
                                <option key={m.id_metodo_pago} value={m.id_metodo_pago}>{m.nombre}</option>
                            ))}
                        </select>
                    </div>
                    <div className="total-display">
                        <h2>Total: S/ {totalCalculado}</h2>
                    </div>
                    <button
                        className="btn-generate"
                        onClick={handleGenerarVenta}
                        style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white' }}
                    >
                        Generar venta
                    </button>
                </div>

                {/* PANEL DERECHO: CARRITO Y PRODUCTOS */}
                <div className="card-panel" style={{ flex: 2 }}>
                    <h3>Carrito de Compras</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Producto:</label>
                            <select value={formDetalle.id_producto} onChange={handleProductoChange}>
                                <option value="">Seleccione el producto.</option>
                                {productos.map(p => (
                                    <option key={p.id_producto} value={p.id_producto}>
                                        {p.id_producto} | {p.nombre} | Stock: {p.stock_actual} | Mínimo: {p.stock_minimo}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="form-row" style={{ marginTop: '10px' }}>
                        <div className="form-group">
                            <label>Precio Unitario:</label>
                            <input type="number" min="0" step="0.01" value={formDetalle.precio_unitario} onChange={handlePrecioChange} />
                        </div>
                        <div className="form-group">
                            <label>Cantidad:</label>
                            <input type="number" value={formDetalle.cantidad} onChange={handleCantidadChange} min="1" />
                        </div>
                        <div className="form-group">
                            <label>Subtotal:</label>
                            <input type="number" value={formDetalle.subtotal} readOnly style={{ backgroundColor: '#e9ecef' }} />
                        </div>
                    </div>

                    <button onClick={agregarAlCarrito} className="btn-save">Añadir producto</button>
                    <div style={{ overflowX: 'auto' }}>
                        <table className="main-table" style={{ fontSize: '13px' }}>
                            <thead>
                                <tr>
                                    <th>ID Venta (Ref)</th>
                                    <th>ID Prod</th>
                                    <th>Producto</th>
                                    <th>P. Unitario</th>
                                    <th>Cantidad</th>
                                    <th>Subtotal</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((item, index) => (
                                    <tr key={index}>
                                        <td>#{proximoId}</td>
                                        <td>{item.id_producto}</td>
                                        <td>{item.nombre_producto}</td>
                                        <td>S/ {item.precio_unitario}</td>
                                        <td>{item.cantidad}</td>
                                        <td>S/ {item.subtotal.toFixed(2)}</td>
                                        <td>
                                            <button className="btn-delete" onClick={() => quitarDelCarrito(index)}>Quitar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <hr />

            {/* TABLA DE HISTORIAL DE VENTAS */}
            <h3>Historial de Ventas</h3>
            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID Venta</th>
                        <th>Fecha</th>
                        <th>Método Pago</th>
                        <th>Total</th>
                        <th>ID Cliente</th>
                        <th>Cliente</th>
                        <th>ID Usuario</th>
                        <th>Usuario</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {ventas.map(v => {
                        const clienteInfo = clientes.find(c => c.id_cliente === v.id_cliente);
                        const usuarioInfo = usuarios.find(u => u.id_usuario === v.id_usuario);
                        const metodoInfo = metodosPago.find(m => m.id_metodo_pago === v.id_metodo_pago);

                        return (
                            <tr key={v.id_venta}>
                                <td>{v.id_venta}</td>
                                <td>{new Date(v.fecha_venta).toLocaleString()}</td>
                                <td>{metodoInfo ? metodoInfo.nombre : v.id_metodo_pago}</td>
                                <td>S/ {v.total}</td>
                                <td>{v.id_cliente}</td>
                                <td>{clienteInfo ? `${clienteInfo.nombres} ${clienteInfo.apellidos}` : 'No encontrado'}</td>
                                <td>{v.id_usuario}</td>
                                <td>{usuarioInfo ? `${usuarioInfo.nombres} ${usuarioInfo.apellidos}` : 'No encontrado'}</td>
                                <td>
                                    <button
                                        className="btn-edit"
                                        onClick={() => navigate(`/ventas/${v.id_venta}`)}
                                    >
                                        Ver detalles
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default Ventas;