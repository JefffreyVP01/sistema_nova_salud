import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

const Inventario = () => {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);

    const [form, setForm] = useState({
        id_producto: null,
        nombre: '',
        descripcion: '',
        precio_venta: '',
        stock_actual: '',
        stock_minimo: '',
        id_categoria: ''
    });
    const [editMode, setEditMode] = useState(false);

    const [busqueda, setBusqueda] = useState('');
    const [filtroCategoria, setFiltroCategoria] = useState('');

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [resProd, resCat] = await Promise.all([
                api.get('productos'),
                api.get('categorias')
            ]);
            setProductos(resProd);
            setCategorias(resCat);
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                nombre: form.nombre,
                descripcion: form.descripcion,
                precio_venta: parseFloat(form.precio_venta),
                stock_actual: parseInt(form.stock_actual, 10),
                stock_minimo: parseInt(form.stock_minimo, 10),
                id_categoria: parseInt(form.id_categoria, 10)
            };

            if (editMode) {
                await api.put('productos', form.id_producto, payload);
            } else {
                await api.post('productos', payload);
            }
            resetForm();
            cargarDatos();
        } catch (error) {
            console.error(error);
            alert("Error al procesar producto. Verifica los datos.");
        }
    };

    const handleEdit = (item) => {
        setEditMode(true);
        setForm({
            id_producto: item.id_producto,
            nombre: item.nombre,
            descripcion: item.descripcion,
            precio_venta: item.precio_venta,
            stock_actual: item.stock_actual,
            stock_minimo: item.stock_minimo,
            id_categoria: item.id_categoria
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este producto?")) {
            try {
                await api.delete('productos', id);
                cargarDatos();
            } catch (error) {
                console.error(error);
            }
        }
    };

    const resetForm = () => {
        setForm({
            id_producto: null,
            nombre: '',
            descripcion: '',
            precio_venta: '',
            stock_actual: '',
            stock_minimo: '',
            id_categoria: ''
        });
        setEditMode(false);
    };

    const resultadosBusqueda = productos.filter(item => {
        const coincideTexto = item.nombre.toLowerCase().includes(busqueda.toLowerCase());
        const coincideCategoria = filtroCategoria === '' || item.id_categoria.toString() === filtroCategoria;
        return coincideTexto && coincideCategoria;
    });

    const limpiarFiltros = () => {
        setBusqueda('');
        setFiltroCategoria('');
    };

    const productosAlerta = productos.filter(item => item.stock_actual <= item.stock_minimo);

    return (
        <div>
            <h2 className="page-title">Gestión de Inventario</h2>

            <form onSubmit={handleSubmit} className="admin-form" style={{ maxWidth: '100%' }}>
                <div className="form-row">
                    <div className="form-group">
                        <label>Nombre del Producto:</label>
                        <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Descripción:</label>
                        <input type="text" name="descripcion" value={form.descripcion} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Precio de Venta:</label>
                        <input type="number" step="0.01" name="precio_venta" value={form.precio_venta} onChange={handleChange} required />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Stock Actual:</label>
                        <input type="number" name="stock_actual" value={form.stock_actual} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Stock Mínimo:</label>
                        <input type="number" name="stock_minimo" value={form.stock_minimo} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Categoría:</label>
                        <select name="id_categoria" value={form.id_categoria} onChange={handleChange} required>
                            <option value="">Seleccione Categoría</option>
                            {categorias.map(item => (
                                <option key={item.id_categoria} value={item.id_categoria}>{item.nombre}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="form-row">
                    <button type="submit" className="btn-save" style={{ width: '200px' }}>{editMode ? 'Actualizar Producto' : 'Guardar Producto'}</button>
                    {editMode && <button type="button" onClick={resetForm} className="btn-cancel">Cancelar</button>}
                </div>
            </form>

            <hr />

            <div className="search-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar producto por nombre..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                <select
                    className="search-select"
                    value={filtroCategoria}
                    onChange={(e) => setFiltroCategoria(e.target.value)}
                    style={{ marginLeft: '10px' }}
                >
                    <option value="">Todas las Categorías</option>
                    {categorias.map(item => (
                        <option key={item.id_categoria} value={item.id_categoria}>{item.nombre}</option>
                    ))}
                </select>
                <button onClick={limpiarFiltros} className="btn-cancel">Limpiar</button>
            </div>

            {productosAlerta.length > 0 && (
                <div className="stock-alert">
                    <strong>⚠️ Alerta de Stock:</strong> Los siguientes productos han alcanzado o superado el límite mínimo:
                    <ul>
                        {productosAlerta.map(item => (
                            <li key={item.id_producto}>
                                {item.nombre} (Stock actual: {item.stock_actual} / Mínimo: {item.stock_minimo})
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Mínimo</th>
                        <th>Categoría</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {resultadosBusqueda.map(item => (
                        <tr key={item.id_producto}>
                            <td>{item.id_producto}</td>
                            <td>{item.nombre}</td>
                            <td>{item.descripcion}</td>
                            <td>S/ {item.precio_venta}</td>
                            <td style={{ color: item.stock_actual <= item.stock_minimo ? 'red' : 'black' }}>
                                {item.stock_actual}
                            </td>
                            <td>{item.stock_minimo}</td>
                            <td>
                                {item.nombre_categoria || item.id_categoria}
                            </td>
                            <td>
                                <button className="btn-edit" onClick={() => handleEdit(item)}>Editar</button>
                                <button className="btn-delete" onClick={() => handleDelete(item.id_producto)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Inventario;