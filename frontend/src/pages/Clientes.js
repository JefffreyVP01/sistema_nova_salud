import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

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

    return (
        <div>
            <h2>Cartera de Clientes</h2>
            <form onSubmit={handleSubmit}>
                <label>Nombres:</label>
                <input type="text" name="nombres" value={form.nombres} onChange={handleChange} required />

                <label>Apellidos:</label>
                <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} required />

                <label>Tipo Documento:</label>
                <select name="id_tipo_documento" value={form.id_tipo_documento} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    {tiposDoc.map(item => (
                        <option key={item.id_tipo_documento} value={item.id_tipo_documento}>
                            {item.nombre}
                        </option>
                    ))}
                </select>

                <label>N° Documento:</label>
                <input type="text" name="numero_documento" value={form.numero_documento} onChange={handleChange} required />

                <label>Celular:</label>
                <input type="text" name="celular" value={form.celular} onChange={handleChange} />

                <label>Correo Electrónico:</label>
                <input type="email" name="correo" value={form.correo} onChange={handleChange} />

                <button type="submit">{editMode ? 'Actualizar Cliente' : 'Registrar Cliente'}</button>
                {editMode && <button type="button" onClick={resetForm}>Cancelar</button>}
            </form>

            <hr />

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>T. Doc</th>
                        <th>N° Documento</th>
                        <th>Celular</th>
                        <th>Correo</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map(item => (
                        <tr key={item.id_cliente}>
                            <td>{item.id_cliente}</td>
                            <td>{item.nombres}</td>
                            <td>{item.apellidos}</td>
                            <td>{item.id_tipo_documento}</td>
                            <td>{item.numero_documento}</td>
                            <td>{item.celular}</td>
                            <td>{item.correo}</td>
                            <td>
                                <button onClick={() => handleEdit(item)}>Editar</button>
                                <button onClick={() => handleDelete(item.id_cliente)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Clientes;