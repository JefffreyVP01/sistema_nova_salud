import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/api';

const Ventas = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();

    const idUsuarioLogueado = user?.id_usuario || 1;

    const [ventas, setVentas] = useState([]);
    const [productos, setProductos] = useState([]);
    const [metodosPago, setMetodosPago] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [cart, setCart] = useState([]);

    const [formVenta, setFormVenta] = useState({
        id_usuario: idUsuarioLogueado,
        id_cliente: location.state?.id_cliente || '',
        id_metodo_pago: ''
    });

    const [formDetalle, setFormDetalle] = useState({
        id_producto: '',
        nombre_producto: '',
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
                api.get('metodo_pago'),
                api.get('clientes'),
                api.get('usuarios')
            ]);
            setVentas(resVentas);
            setProductos(resProd);
            setMetodosPago(resMetodos);
            setClientes(resCli);
            setUsuarios(resUsu);
        } catch (error) {
            console.error("Error de conexión:", error);
        }
    };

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
        let cant = parseInt(e.target.value, 10);
        if (isNaN(cant) || cant < 0) cant = 0;

        const productoElegido = productos.find(p => p.id_producto === formDetalle.id_producto);

        if (productoElegido) {
            if (cant > productoElegido.stock_actual) {
                alert(`Stock insuficiente. Solo hay ${productoElegido.stock_actual} unidades disponibles.`);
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
        const nuevoPrecio = parseFloat(e.target.value);
        if (isNaN(nuevoPrecio) || nuevoPrecio < 0) return;

        setFormDetalle({
            ...formDetalle,
            precio_unitario: nuevoPrecio,
            subtotal: parseFloat((formDetalle.cantidad * nuevoPrecio).toFixed(2))
        });
    };

    const validarProductoAlCarrito = () => {
        if (!formDetalle.id_producto) {
            alert("Error: Debe seleccionar un producto.");
            return false;
        }
        if (formDetalle.cantidad <= 0) {
            alert("Error: La cantidad debe ser mayor a 0.");
            return false;
        }
        return true;
    };

    const agregarAlCarrito = () => {
        if (!validarProductoAlCarrito()) return;

        const productoExistente = cart.find(item => item.id_producto === formDetalle.id_producto);
        const productoBase = productos.find(p => p.id_producto === formDetalle.id_producto);

        if (productoExistente) {
            const nuevaCantidad = productoExistente.cantidad + formDetalle.cantidad;
            if (productoBase && nuevaCantidad > productoBase.stock_actual) {
                alert(`Error: La cantidad total en el carrito excede el stock disponible (${productoBase.stock_actual}).`);
                return;
            }

            const nuevoCarrito = cart.map(item => {
                if (item.id_producto === formDetalle.id_producto) {
                    return {
                        ...item,
                        cantidad: nuevaCantidad,
                        subtotal: parseFloat((nuevaCantidad * item.precio_unitario).toFixed(2))
                    };
                }
                return item;
            });
            setCart(nuevoCarrito);
        } else {
            const nuevoItem = {
                id_producto: formDetalle.id_producto,
                nombre_producto: formDetalle.nombre_producto,
                cantidad: formDetalle.cantidad,
                precio_unitario: parseFloat(formDetalle.precio_unitario),
                subtotal: formDetalle.subtotal
            };
            setCart([...cart, nuevoItem]);
        }

        setFormDetalle({ id_producto: '', nombre_producto: '', precio_unitario: '', cantidad: '', subtotal: 0 });
    };

    const quitarDelCarrito = (index) => {
        const nuevoCarrito = [...cart];
        nuevoCarrito.splice(index, 1);
        setCart(nuevoCarrito);
    };

    const totalCalculado = cart.reduce((acc, item) => acc + item.subtotal, 0).toFixed(2);
    const proximoId = ventas.length > 0 ? Math.max(...ventas.map(v => v.id_venta)) + 1 : 1;

    const validarVenta = () => {
        if (!formVenta.id_cliente) {
            alert("Error: Debe seleccionar un cliente desde el módulo de Clientes.");
            return false;
        }
        if (!formVenta.id_metodo_pago) {
            alert("Error: Debe seleccionar un método de pago.");
            return false;
        }
        if (cart.length === 0) {
            alert("Error: El carrito está vacío. Agregue al menos un producto para procesar la venta.");
            return false;
        }
        return true;
    };

    const handleGenerarVenta = async () => {
        if (!validarVenta()) return;

        try {
            const dataVenta = {
                fecha_venta: new Date().toISOString(),
                total: parseFloat(totalCalculado),
                id_metodo_pago: parseInt(formVenta.id_metodo_pago, 10),
                id_cliente: parseInt(formVenta.id_cliente, 10),
                id_usuario: parseInt(formVenta.id_usuario, 10)
            };

            const respuestaVenta = await api.post('ventas', dataVenta);
            const idGenerado = respuestaVenta.id_venta;

            if (!idGenerado) throw new Error("El backend no devolvió el ID de la venta generada.");

            for (let item of cart) {
                await api.post('detalle_ventas', {
                    id_venta: idGenerado,
                    id_producto: item.id_producto,
                    cantidad: item.cantidad,
                    precio_unitario: item.precio_unitario,
                    subtotal: item.subtotal
                });

                const productoActualizado = productos.find(p => p.id_producto === item.id_producto);
                if (productoActualizado) {
                    await api.put('productos', item.id_producto, {
                        ...productoActualizado,
                        stock_actual: productoActualizado.stock_actual - item.cantidad
                    });
                }
            }

            alert("Venta procesada y registrada con éxito.");
            setCart([]);
            setFormVenta({ ...formVenta, id_metodo_pago: '' });
            cargarDatos();
        } catch (error) {
            console.error(error);
            alert("Hubo un error crítico al procesar la venta.");
        }
    };

    const clienteSeleccionado = clientes.find(c => c.id_cliente === formVenta.id_cliente);
    const displayCliente = clienteSeleccionado 
        ? `${clienteSeleccionado.nombres} ${clienteSeleccionado.apellidos}` 
        : (formVenta.id_cliente ? `Cargando datos... (ID: ${formVenta.id_cliente})` : 'Seleccione en módulo Clientes');

    return (
        <div>
            <h2 className="page-title">Gestor de Ventas</h2>
            <div className="sales-container">
                <div className="card-panel" style={{ flex: 1 }}>
                    <h3>Datos de Venta</h3>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>ID de Venta (Ref):</label>
                        <input type="text" value={`#${proximoId}`} readOnly style={{ backgroundColor: '#e9ecef' }} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>ID de Usuario (Vendedor):</label>
                        <input type="text" value={formVenta.id_usuario} readOnly style={{ backgroundColor: '#e9ecef' }} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>Cliente Seleccionado:</label>
                        <input
                            type="text"
                            value={displayCliente}
                            readOnly
                            style={{ backgroundColor: '#e9ecef', fontWeight: clienteSeleccionado ? 'bold' : 'normal' }}
                        />
                    </div>
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                        <label>Método de pago:</label>
                        <select
                            value={formVenta.id_metodo_pago}
                            onChange={(e) => setFormVenta({ ...formVenta, id_metodo_pago: e.target.value })}
                        >
                            <option value="">Seleccione un método de pago</option>
                            {metodosPago.filter(m => m.estado === 1).map(m => (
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
                        style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', fontWeight: 'bold' }}
                    >
                        Procesar Venta
                    </button>
                </div>

                <div className="card-panel" style={{ flex: 2 }}>
                    <h3>Carrito de Compras</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Producto:</label>
                            <select value={formDetalle.id_producto} onChange={handleProductoChange}>
                                <option value="">Seleccione el producto</option>
                                {productos.map(p => (
                                    <option key={p.id_producto} value={p.id_producto} disabled={p.stock_actual <= 0}>
                                        {p.nombre} | Disp: {p.stock_actual} | S/ {p.precio_venta}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="form-row" style={{ marginTop: '10px' }}>
                        <div className="form-group">
                            <label>Precio Unitario (S/):</label>
                            <input type="number" min="0" step="0.01" value={formDetalle.precio_unitario} onChange={handlePrecioChange} />
                        </div>
                        <div className="form-group">
                            <label>Cantidad:</label>
                            <input type="number" value={formDetalle.cantidad} onChange={handleCantidadChange} min="1" />
                        </div>
                        <div className="form-group">
                            <label>Subtotal (S/):</label>
                            <input type="number" value={formDetalle.subtotal} readOnly style={{ backgroundColor: '#e9ecef' }} />
                        </div>
                    </div>

                    <button onClick={agregarAlCarrito} className="btn-save">Añadir al Carrito</button>
                    <div style={{ overflowX: 'auto', marginTop: '15px' }}>
                        <table className="main-table" style={{ fontSize: '13px' }}>
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>P. Unitario</th>
                                    <th>Cantidad</th>
                                    <th>Subtotal</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.nombre_producto}</td>
                                        <td>S/ {item.precio_unitario}</td>
                                        <td>{item.cantidad}</td>
                                        <td style={{ fontWeight: 'bold' }}>S/ {item.subtotal.toFixed(2)}</td>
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

            <h3>Historial de Ventas</h3>
            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID Venta</th>
                        <th>Fecha</th>
                        <th>Método Pago</th>
                        <th>Total</th>
                        <th>Cliente</th>
                        <th>Vendedor</th>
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
                                <td style={{ fontWeight: 'bold' }}>S/ {v.total}</td>
                                <td>{clienteInfo ? `${clienteInfo.nombres} ${clienteInfo.apellidos}` : v.id_cliente}</td>
                                <td>{usuarioInfo ? `${usuarioInfo.nombres} ${usuarioInfo.apellidos}` : v.id_usuario}</td>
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