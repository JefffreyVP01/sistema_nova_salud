import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import { useNavigate } from 'react-router-dom';

const Clientes = () => {
    const [clientes, setClientes] = useState([]);
    const [tiposDoc, setTiposDoc] = useState([]);

    const [form, setForm] = useState({
        id_cliente: null,
        nombres: '',
        apellidos: '',
        id_tipo_documento: '',
        numero_documento: '',
        celular: '',
        correo: ''
    });
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [resClientes, resDocs] = await Promise.all([
                api.get('clientes'),
                api.get('tipo_documento')
            ]);
            setClientes(resClientes);
            setTiposDoc(resDocs);
        } catch (error) {
            console.error("Error al cargar datos de clientes:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put('clientes', form.id_cliente, form);
            } else {
                await api.post('clientes', form);
            }
            resetForm();
            cargarDatos();
        } catch (error) {
            console.error("Error al procesar cliente:", error);
        }
    };

    const handleEdit = (item) => {
        setEditMode(true);
        setForm(item);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Está seguro de eliminar este cliente?")) {
            await api.delete('clientes', id);
            cargarDatos();
        }
    };

    const resetForm = () => {
        setForm({
            id_cliente: null,
            nombres: '',
            apellidos: '',
            id_tipo_documento: '',
            numero_documento: '',
            celular: '',
            correo: ''
        });
        setEditMode(false);
    };

    const navigate = useNavigate();

    const [busqueda, setBusqueda] = useState('');
    const resultadosBusqueda = clientes.filter(item =>
        item.nombres.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.apellidos.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.numero_documento.includes(busqueda) ||
        item.correo.toLowerCase().includes(busqueda.toLowerCase()) ||
        item.celular.includes(busqueda)
    );

    return (
        <div>
            <h2 className="page-title">Registros de Clientes</h2>
            <form onSubmit={handleSubmit} className="admin-form" style={{ maxWidth: '100%' }}>
                <div className="form-row">
                    <div className="form-group">
                        <label>Nombres:</label>
                        <input type="text" name="nombres" value={form.nombres} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Apellidos:</label>
                        <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} required />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Tipo de Documento:</label>
                        <select name="id_tipo_documento" value={form.id_tipo_documento} onChange={handleChange} required>
                            <option value="">Seleccione el Tipo de Documento</option>
                            {tiposDoc.map(item => (
                                <option key={item.id_tipo_documento} value={item.id_tipo_documento}>
                                    {item.nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Número de  Documento:</label>
                        <input type="text" name="numero_documento" value={form.numero_documento} onChange={handleChange} required />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Celular:</label>
                        <input type="text" name="celular" value={form.celular} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Correo Electrónico:</label>
                        <input type="email" name="correo" value={form.correo} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <button type="submit" className="btn-save" style={{ width: '200px' }}>{editMode ? 'Actualizar Cliente' : 'Guardar Cliente'}</button>
                    {editMode && <button type="button" onClick={resetForm} className="btn-cancel" style={{ width: '150px' }}>Cancelar</button>}
                </div>
            </form>

            <hr />

            <div className="search-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar por nombres, apellidos, documento, correo, celular"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                <button className="btn-cancel" onClick={() => setBusqueda('')}>Limpiar</button>
            </div>

            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>Tipo Doc.</th>
                        <th>N° Documento</th>
                        <th>Celular</th>
                        <th>Correo</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {resultadosBusqueda.map(item => (
                        <tr key={item.id_cliente}>
                            <td>{item.id_cliente}</td>
                            <td>{item.nombres}</td>
                            <td>{item.apellidos}</td>
                            <td>{item.id_tipo_documento}</td>
                            <td>{item.numero_documento}</td>
                            <td>{item.celular}</td>
                            <td>{item.correo}</td>
                            <td>
                                <button className="btn-venta" onClick={() => navigate('/ventas', { state: { id_cliente: item.id_cliente } })}>Venta</button>
                                <button className="btn-edit" onClick={() => handleEdit(item)}>Editar</button>
                                <button className="btn-delete" onClick={() => handleDelete(item.id_cliente)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Clientes;