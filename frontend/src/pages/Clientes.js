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
    const [busqueda, setBusqueda] = useState('');
    const navigate = useNavigate();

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
            console.error(error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const validarFormulario = () => {
        const { nombres, apellidos, id_tipo_documento, numero_documento, celular, correo } = form;

        if (!nombres.trim() || !apellidos.trim() || !id_tipo_documento || !numero_documento.trim() || !celular.trim() || !correo.trim()) {
            alert("Error: Todos los campos son obligatorios y no pueden estar vacíos.");
            return false;
        }

        const tipoDocSeleccionado = tiposDoc.find(t => t.id_tipo_documento.toString() === id_tipo_documento.toString());
        const nombreDoc = tipoDocSeleccionado ? tipoDocSeleccionado.nombre.toUpperCase() : '';
        const docTrim = numero_documento.trim();

        if (nombreDoc === 'DNI') {
            if (docTrim.length !== 8 || isNaN(docTrim)) {
                alert("Error: El DNI debe contener exactamente 8 números. No se permiten letras.");
                return false;
            }
        } else if (nombreDoc === 'RUC') {
            if (docTrim.length !== 11 || isNaN(docTrim)) {
                alert("Error: El RUC debe contener exactamente 11 números. No se permiten letras.");
                return false;
            }
        } else if (nombreDoc === 'PASAPORTE') {
            if (docTrim.length < 8 || docTrim.length > 12) {
                alert("Error: El Pasaporte debe tener entre 8 y 12 caracteres.");
                return false;
            }
        }

        const celTrim = celular.trim();
        if (celTrim.length !== 9 || isNaN(celTrim) || !celTrim.startsWith('9')) {
            alert("Error: El celular debe tener exactamente 9 dígitos numéricos y empezar con '9'.");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo.trim())) {
            alert("Error: Ingrese un correo electrónico válido.");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validarFormulario()) {
            return;
        }

        try {
            const payload = {
                nombres: form.nombres.trim(),
                apellidos: form.apellidos.trim(),
                id_tipo_documento: parseInt(form.id_tipo_documento, 10),
                numero_documento: form.numero_documento.trim(),
                celular: form.celular.trim(),
                correo: form.correo.trim()
            };

            if (editMode) {
                await api.put('clientes', form.id_cliente, payload);
            } else {
                await api.post('clientes', payload);
            }
            resetForm();
            cargarDatos();
        } catch (error) {
            console.error(error);
            alert("Error al procesar el cliente. Verifique si el número de documento ya existe en la base de datos.");
        }
    };

    const handleEdit = (item) => {
        setEditMode(true);
        setForm({
            id_cliente: item.id_cliente,
            nombres: item.nombres,
            apellidos: item.apellidos,
            id_tipo_documento: item.id_tipo_documento,
            numero_documento: item.numero_documento,
            celular: item.celular,
            correo: item.correo
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Está seguro de eliminar este cliente?")) {
            try {
                await api.delete('clientes', id);
                cargarDatos();
            } catch (error) {
                console.error(error);
            }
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

    const resultadosBusqueda = clientes.filter(item => {
        const term = busqueda.toLowerCase();
        return (
            (item.nombres || '').toLowerCase().includes(term) ||
            (item.apellidos || '').toLowerCase().includes(term) ||
            (item.numero_documento || '').includes(term) ||
            (item.correo || '').toLowerCase().includes(term) ||
            (item.celular || '').includes(term)
        );
    });

    return (
        <div>
            <h2 className="page-title">Registros de Clientes</h2>
            <form onSubmit={handleSubmit} className="admin-form" style={{ maxWidth: '100%' }} noValidate>
                <div className="form-row">
                    <div className="form-group">
                        <label>Nombres:</label>
                        <input type="text" name="nombres" value={form.nombres} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Apellidos:</label>
                        <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Tipo de Documento:</label>
                        <select name="id_tipo_documento" value={form.id_tipo_documento} onChange={handleChange}>
                            <option value="">Seleccione el Tipo de Documento</option>
                            {tiposDoc.map(item => (
                                <option key={item.id_tipo_documento} value={item.id_tipo_documento}>
                                    {item.nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Número de Documento:</label>
                        <input type="text" name="numero_documento" value={form.numero_documento} onChange={handleChange} />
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
                            <td>{item.tipo_documento || item.id_tipo_documento}</td>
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