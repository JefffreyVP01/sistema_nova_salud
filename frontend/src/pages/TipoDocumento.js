import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

const TipoDocumento = () => {
    const [data, setData] = useState([]);
    const [form, setForm] = useState({ id_tipo_documento: null, nombre: '', estado: true });
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const res = await api.get('tipo_documento');
            setData(res);
        } catch (error) {
            console.error("Error al cargar tipo de documento:", error);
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
                await api.put('tipo_documento', form.id_tipo_documento, form);
            } else {
                await api.post('tipo_documento', form);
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
        if (window.confirm("¿Estás seguro de eliminar este tipo de documento?")) {
            try {
                await api.delete('tipo_documento', id);
                cargarDatos();
            } catch (error) {
                console.error("Error al eliminar:", error);
            }
        }
    };

    const resetForm = () => {
        setForm({ id_tipo_documento: null, nombre: '', estado: true });
        setEditMode(false);
    };

    return (
        <div>
            <h2 className="page-title">Administración de Tipos de Documento</h2>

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
                <button type="submit" className="btn-save">{editMode ? 'Actualizar Tipo Doc.' : 'Guardar Tipo Documento'}</button>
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
                        <tr key={item.id_tipo_documento}>
                            <td>{item.id_tipo_documento}</td>
                            <td>{item.nombre}</td>
                            <td>{item.estado ? 'Activo' : 'Inactivo'}</td>
                            <td>
                                <button className="btn-edit" onClick={() => handleEdit(item)}>Editar</button>
                                <button className="btn-delete" onClick={() => handleDelete(item.id_tipo_documento)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TipoDocumento;