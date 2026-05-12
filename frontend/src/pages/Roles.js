import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

const Roles = () => {
    const [data, setData] = useState([]);
    const [form, setForm] = useState({ id_rol: null, nombre: '', estado: true });
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const res = await api.get('roles');
            setData(res);
        } catch (error) {
            console.error("Error al cargar roles:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put('roles', form.id_rol, form);
            } else {
                await api.post('roles', form);
            }
            resetForm();
            cargarDatos();
        } catch (error) {
            console.error("Error al guardar:", error);
        }
    };

    const handleEdit = (item) => {
        setEditMode(true);
        setForm(item);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este rol?")) {
            try {
                await api.delete('roles', id);
                cargarDatos();
            } catch (error) {
                console.error("Error al eliminar:", error);
            }
        }
    };

    const resetForm = () => {
        setForm({ id_rol: null, nombre: '', estado: true });
        setEditMode(false);
    };

    return (
        <div>
            <h2 className="page-title">Administración de Roles</h2>

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label>Nombre:</label>
                    <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required />
                </div>
                <div className="form-group check-group">
                    <label>Estado (Habilitado):</label>
                    <input type="checkbox" name="estado" checked={form.estado} onChange={handleChange} />
                </div>
                <button type="submit" className="btn-save">{editMode ? 'Actualizar Rol' : 'Guardar Rol'}</button>
                {editMode && <button type="button" onClick={resetForm} className="btn-cancel">Cancelar</button>}
            </form>

            <hr />

            {/* TABLA */}
            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id_rol}>
                            <td>{item.id_rol}</td>
                            <td>{item.nombre}</td>
                            <td>{item.estado ? 'Activo' : 'Inactivo'}</td>
                            <td>
                                <button className="btn-edit" onClick={() => handleEdit(item)}>Editar</button>
                                <button className="btn-delete" onClick={() => handleDelete(item.id_rol)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Roles;