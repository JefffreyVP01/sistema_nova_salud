import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

const Usuarios = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [roles, setRoles] = useState([]);
    const [tiposDoc, setTiposDoc] = useState([]);

    const [form, setForm] = useState({
        id_usuario: null, 
        nombres: '', 
        apellidos: '', 
        id_tipo_documento: '',
        numero_documento: '', 
        fecha_nacimiento: '', 
        direccion: '',
        celular: '', 
        correo: '', 
        clave: '', 
        id_rol: '', 
        estado: true
    });
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [resUser, resRoles, resDocs] = await Promise.all([
                api.get('usuarios'),
                api.get('roles'),
                api.get('tipo_documento')
            ]);
            setUsuarios(resUser);
            setRoles(resRoles);
            setTiposDoc(resDocs);
        } catch (error) {
            console.error("Error cargando datos:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put('usuarios', form.id_usuario, form);
            } else {
                await api.post('usuarios', form);
            }
            resetForm();
            cargarDatos();
        } catch (error) {
            console.error("Error al procesar:", error);
        }
    };

    const handleEdit = (item) => {
        setEditMode(true);
        const fechaFormateada = item.fecha_nacimiento ? item.fecha_nacimiento.split('T')[0] : '';
        setForm({ ...item, fecha_nacimiento: fechaFormateada });
    };

    const resetForm = () => {
        setForm({
            id_usuario: null, 
            nombres: '', 
            apellidos: '', 
            id_tipo_documento: '',
            numero_documento: '', 
            fecha_nacimiento: '', 
            direccion: '',
            celular: '', 
            correo: '', 
            clave: '', 
            id_rol: '', 
            estado: true
        });
        setEditMode(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
            await api.delete('usuarios', id);
            cargarDatos();
        }
    };

    return (
        <div>
            <h2>Gestión de Usuarios</h2>
            <form onSubmit={handleSubmit}>
                <label>Nombres:</label>
                <input type="text" name="nombres" value={form.nombres} onChange={handleChange} required />

                <label>Apellidos:</label>
                <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} required />

                <label>Tipo de Documento:</label>
                <select name="id_tipo_documento" value={form.id_tipo_documento} onChange={handleChange} required>
                    <option value="">Seleccione el Tipo de Documento</option>
                    {tiposDoc.map(item => <option key={item.id_tipo_documento} value={item.id_tipo_documento}>{item.nombre}</option>)}
                </select>

                <label>Número de Documento:</label>
                <input type="text" name="numero_documento" value={form.numero_documento} onChange={handleChange} required />

                <label>Fecha de Nacimiento:</label>
                <input type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={handleChange} required />

                <label>Dirección:</label>
                <input type="text" name="direccion" value={form.direccion} onChange={handleChange} />

                <label>Celular:</label>
                <input type="text" name="celular" value={form.celular} onChange={handleChange} />

                <label>Correo:</label>
                <input type="email" name="correo" value={form.correo} onChange={handleChange} required />

                <label>Clave:</label>
                <input type="password" name="clave" value={form.clave} onChange={handleChange} required={!editMode} />

                <label>Rol:</label>
                <select name="id_rol" value={form.id_rol} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    {roles.map(item => <option key={item.id_rol} value={item.id_rol}>{item.nombre}</option>)}
                </select>

                <label>Estado Activo:</label>
                <input type="checkbox" name="estado" checked={form.estado} onChange={handleChange} />

                <button type="submit">{editMode ? 'Actualizar' : 'Guardar'}</button>
                {editMode && <button type="button" onClick={resetForm}>Cancelar</button>}
            </form>

            <hr />

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>Tipo Doc.</th>
                        <th>N° Documento</th>
                        <th>F. Nacimiento</th>
                        <th>Dirección</th>
                        <th>Celular</th>
                        <th>Correo</th>
                        <th>Rol</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map(item => (
                        <tr key={item.id_usuario}>
                            <td>{item.id_usuario}</td>
                            <td>{item.nombres}</td>
                            <td>{item.apellidos}</td>
                            <td>{item.id_tipo_documento}</td>
                            <td>{item.numero_documento}</td>
                            <td>{item.fecha_nacimiento ? item.fecha_nacimiento.split('T')[0] : ''}</td>
                            <td>{item.direccion}</td>
                            <td>{item.celular}</td>
                            <td>{item.correo}</td>
                            <td>{item.id_rol}</td>
                            <td>{item.estado ? 'Activo' : 'Inactivo'}</td>
                            <td>
                                <button onClick={() => handleEdit(item)}>Editar</button>
                                <button onClick={() => handleDelete(item.id_usuario)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Usuarios;